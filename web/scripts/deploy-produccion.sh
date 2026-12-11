#!/usr/bin/env bash
#
# Publish the site to pro-corp.net.
#
# Production is a shared document root: the static site lives alongside
# WordPress, the legacy client portal in /login/, /crm/ and several microsites.
# A careless sync here takes all of that down, so this script refuses to run
# unless the build looks right, never deletes anything remote, and never touches
# the .htaccess that holds the whole arrangement together.
#
# Usage:
#   ./scripts/deploy-produccion.sh              # snapshot + build + sync
#   ./scripts/deploy-produccion.sh --dry-run    # rehearse, writes nothing
#   ./scripts/deploy-produccion.sh --sin-snapshot   # skip the Supabase capture
#   ./scripts/deploy-produccion.sh --yes        # skip the interactive confirm
#                                                # (CI/deploy-bot only — never type this by hand)
#
set -euo pipefail

SSH_ALIAS="procorp-portal"
REMOTE_DIR="public_html"
SITE_URL="https://www.pro-corp.net"

cd "$(dirname "$0")/.."

DRY_RUN=0
SNAPSHOT=1
YES=0
for arg in "$@"; do
  case "$arg" in
    --dry-run)       DRY_RUN=1 ;;
    --sin-snapshot)  SNAPSHOT=0 ;;
    --yes)           YES=1 ;;  # skip the interactive confirm — CI/deploy-bot use only, never pass this by hand
    *) echo "Opción desconocida: $arg" >&2; exit 2 ;;
  esac
done

abort() { printf '\n✗ %s\n' "$1" >&2; exit 1; }
step()  { printf '\n→ %s\n' "$1"; }

# ── 1. Capture the journal from Supabase ────────────────────────────────────
# Supabase (blog.posts) is the source of truth — see
# docs/decisions/0002-journal-source-supabase.md and
# docs/decisions/0004-journal-live-fetch.md. WordPress is no longer captured
# here: doing so overwrites this same content/journal/ snapshot with stale
# WordPress-only data and drops anything published straight to Supabase.
if (( SNAPSHOT )); then
  step "Capturando artículos de Supabase…"
  node scripts/snapshot-supabase.mjs < /dev/null
  if ! git diff --quiet -- content/journal public/journal 2>/dev/null; then
    nuevos=$(git status --porcelain -- content/journal/posts | grep -c '^??' || true)
    echo "  El snapshot trae cambios${nuevos:+ ($nuevos artículos nuevos)}."
    echo "  Acuérdate de commitearlos para que el repo refleje lo publicado."
  else
    echo "  Sin cambios: el snapshot ya estaba al día."
  fi
else
  step "Snapshot omitido (--sin-snapshot)"
fi

# ── 2. Build ────────────────────────────────────────────────────────────────
# No NEXT_PUBLIC_NOINDEX here: that variable belongs to beta, and shipping it to
# production would hide the whole site from search engines.
step "Compilando para producción…"
# < /dev/null: sin terminal, el build se comía la confirmación «publicar» que
# llega por stdin y el script se cancelaba en el read (2026-12-02).
NEXT_PUBLIC_SITE_URL="$SITE_URL" yarn build < /dev/null

# ── 3. Guards ───────────────────────────────────────────────────────────────
# Everything below is cheap and catches the mistakes that would be expensive.
step "Comprobando el build…"
[[ -s out/index.html ]]  || abort "out/index.html no existe o está vacío: el build no sirve."
[[ -d out/_next ]]       || abort "falta out/_next: el build está incompleto."
[[ -s out/robots.txt ]]  || abort "falta out/robots.txt."

# Solo cuenta el grupo general (User-Agent: *): los rastreadores de entrenamiento
# llevan su propio «Disallow: /» a propósito (2026-12-11).
awk 'BEGIN{RS=""} /(^|\n)User-Agent: \*(\n|$)/ && /(^|\n)Disallow: \/(\n|$)/ {f=1} END{exit !f}' out/robots.txt &&
  abort "robots.txt bloquea todo el sitio — es un build de beta. Recompila sin NEXT_PUBLIC_NOINDEX."

grep -rq 'beta\.pro-corp\.net' out/sitemap.xml &&
  abort "el sitemap apunta a beta. Recompila con NEXT_PUBLIC_SITE_URL=$SITE_URL."

archivos=$(find out -type f | wc -l | tr -d ' ')
(( archivos > 500 )) || abort "sólo $archivos archivos en out/: el build parece truncado."
echo "  $archivos archivos, robots y sitemap correctos."

# Articles prerendered as Next's 404 page (2026-11-10): if the build fails to
# fetch a post, its page is written as «This page could not be found» and Apache
# serves it instead of /blog/live-fallback/. That text is in every page's RSC
# payload, so the check is the article itself: an <h1> and no 404 <title>.
# live-fallback and preview are client-rendered on purpose.
sin_articulo=()
for f in out/blog/*/index.html; do
  d=$(basename "$(dirname "$f")")
  case "$d" in live-fallback|preview) continue ;; esac
  if ! grep -q '<h1' "$f" || grep -q '<title>404' "$f"; then sin_articulo+=("$d"); fi
done
(( ${#sin_articulo[@]} == 0 )) ||
  abort "${#sin_articulo[@]} artículos salieron como 404 en el build (${sin_articulo[*]:0:3}…). Repite el build."
echo "  Ningún artículo del blog salió como 404."

# Coherencia para buscadores e IA (2026-12-10): portada, schema, llms.txt y
# sitemap deben nombrar la identidad y todas las líneas de «¿Cómo te ayudamos?».
step "Comprobando coherencia para buscadores e IA…"
node scripts/check-coherencia.mjs out ||
  abort "portada, schema, llms.txt o sitemap no son coherentes (ver arriba). Corrige src/lib/identidad.ts o LINEAS."

# ── 4. Sync ─────────────────────────────────────────────────────────────────
# --checksum: every build rewrites out/ with new timestamps, so without it rsync
#   resends the whole ~1 GB each time.
# --exclude .htaccess: production's .htaccess is NOT the one in public/. It is
#   deploy/htaccess-cutover, which carries the 166 blog redirects and the
#   fallthrough that keeps WordPress serving its landing pages. Overwriting it
#   with the beta one would break the site.
# No --delete, ever: the remote directory holds WordPress, /login/ and the
#   microsites, none of which exist in out/.
RSYNC_FLAGS=(-a --checksum --partial --human-readable --progress --exclude=".htaccess" --stats)

# ── 4a. Quota guard ─────────────────────────────────────────────────────────
# The GoDaddy account is capped at 250 000 files (inodes) shared with WordPress,
# the client portals and their hourly syncs. A deploy writes ~3 600 files plus
# the same number into the rollback copy. If the quota runs out mid-sync, rsync
# fails on mkstemp ("Disk quota exceeded") and can leave the site half-published,
# and the portal syncs start failing with "Unable to create temporary file"
# (2026-11-09/10). Stop before that happens.
MIN_INODOS=12000
libres=$(ssh -o BatchMode=yes "$SSH_ALIAS" 'uapi --output=json Quota get_quota_info' 2>/dev/null |
  sed -n 's/.*"inodes_remain":"\{0,1\}\([0-9][0-9]*\).*/\1/p' || true)
if [[ -z "$libres" ]]; then
  echo "  ⚠ No se pudo leer la cuota de archivos de la cuenta."
elif (( libres < MIN_INODOS )); then
  abort "quedan $libres archivos libres en la cuenta (mínimo $MIN_INODOS). Libera ~/backups-cutover antes de publicar."
else
  echo "  Cuota de archivos: $libres libres."
fi

# ── 4b. Rollback copy ───────────────────────────────────────────────────────
# Every file this sync replaces is moved to ~/backups-cutover/<id>/ (same paths
# as in public_html). It keeps only what changed, not a full copy: never use
# `cp -al public_html` — that full hard-link snapshot exhausts the inode quota.
# Old copies are rotated at the end (step 6).
BACKUP_ID="$(date +%Y%m%d-%H%M)-$(git rev-parse --short HEAD 2>/dev/null || echo build)-rsync"
CONSERVAR_RESPALDOS=2
(( DRY_RUN )) || RSYNC_FLAGS+=(--backup "--backup-dir=../backups-cutover/$BACKUP_ID")

if (( DRY_RUN )); then
  RSYNC_FLAGS+=(--dry-run --itemize-changes)
  step "SIMULACRO: no se escribe nada en el servidor"
elif (( YES )); then
  step "Publicando en $SITE_URL (--yes, sin confirmación interactiva)"
else
  step "Vas a publicar en $SITE_URL (producción, compartida con WordPress y /login/)"
  # Sin terminal (p. ej. desde Claude Code): printf 'publicar\n' | ./scripts/deploy-produccion.sh
  read -r -p "  Escribe 'publicar' para continuar: " respuesta
  [[ "$respuesta" == "publicar" ]] || abort "Cancelado."
fi

rsync "${RSYNC_FLAGS[@]}" -e ssh out/ "$SSH_ALIAS:$REMOTE_DIR/"

# ── 5. Verify ───────────────────────────────────────────────────────────────
if (( DRY_RUN )); then
  printf '\nSimulacro terminado. Nada se escribió.\n'
  exit 0
fi

step "Verificando el sitio publicado…"

# Qué versión quedó arriba. Se lee por SSH y no por HTTP a propósito: el dominio
# está detrás de Sucuri, que puede servir la copia anterior durante un rato — la
# URL pública diría la verdad sobre la caché, no sobre el servidor.
remota=$(ssh -o BatchMode=yes "$SSH_ALIAS" "cat $REMOTE_DIR/version.json" 2>/dev/null || true)
if [[ -n "$remota" ]]; then
  echo "  Publicado: $(printf '%s' "$remota" | tr -d ' \n' | sed -n 's/.*"commit":"\([^"]*\)".*/\1/p')"
  local_commit=$(sed -n 's/.*"commit": "\([^"]*\)".*/\1/p' out/version.json)
  printf '%s' "$remota" | grep -q "\"commit\": \"$local_commit\"" ||
    echo "  ⚠ El servidor no reporta el commit que acabas de compilar ($local_commit)."
else
  echo "  ⚠ No se pudo leer version.json del servidor."
fi

# check-produccion.sh exits 2 when Imunify360 serves its anti-bot challenge to
# this machine (it does after the many requests of a deploy): the HTTP checks
# can't say anything then. That is not a broken site, so instead of aborting —
# which also skipped the backup rotation and let the inode quota fill up — the
# publication is checked over SSH: every file of the build is on the server
# (rsync dry run finds nothing left) and version.json is this commit.
set +e
./scripts/check-produccion.sh
estado_check=$?
set -e
case $estado_check in
  0) ;;
  2)
    step "Comprobando la publicación por SSH (el HTTP está bloqueado por el anti-bot)…"
    pendientes=$(rsync -an --checksum --itemize-changes --exclude=".htaccess" -e ssh out/ "$SSH_ALIAS:$REMOTE_DIR/" 2>/dev/null |
      grep -vc '^\.d' || true)
    (( pendientes == 0 )) || abort "quedan $pendientes archivos sin subir: la publicación está a medias. Repite el rsync."
    [[ -n "$remota" ]] && printf '%s' "$remota" | grep -q "\"commit\": \"$local_commit\"" ||
      abort "el servidor no reporta el commit que acabas de compilar."
    echo "  ✓ Todo el build está en el servidor y version.json es el del commit."
    echo "  ⚠ Abre el sitio en un navegador (pasa el challenge) para verlo con tus ojos."
    ;;
  *) abort "el sitio publicado no pasa las comprobaciones. Revisa antes de dar por buena la publicación." ;;
esac

echo "  Respaldo de lo reemplazado: ~/backups-cutover/$BACKUP_ID"

# ── 6. Rotate rollback copies ───────────────────────────────────────────────
# Only after the published site passed the checks. Keeps the newest
# $CONSERVAR_RESPALDOS "*-rsync" copies; anything else in backups-cutover
# (manual snapshots, .htaccess copies) is left alone.
step "Rotando respaldos (se conservan los $CONSERVAR_RESPALDOS más recientes)…"
ssh -o BatchMode=yes "$SSH_ALIAS" "cd backups-cutover && ls -1dt -- *-rsync 2>/dev/null | tail -n +$((CONSERVAR_RESPALDOS + 1)) |
  while IFS= read -r d; do
    case \"\$d\" in ''|*[!A-Za-z0-9._-]*) continue ;; esac
    [ -d \"\$d\" ] && rm -rf -- \"./\$d\" && echo \"  borrado \$d\"
  done" || echo "  ⚠ No se pudieron rotar los respaldos; revisa ~/backups-cutover a mano."

cat <<'EOF'

Publicado.

Faltan dos pasos, en este orden:
  1. Purgar la caché de Sucuri desde su panel. Hasta entonces los visitantes (y
     los buscadores) pueden seguir viendo la versión anterior.
  2. Después de purgar, avisar a Bing/ChatGPT Search/Copilot de lo que cambió:
       node scripts/indexnow.mjs
     (antes de purgar leerían la copia vieja de Sucuri). Para Google: Search
     Console → Sitemaps → reenviar https://www.pro-corp.net/sitemap.xml.
EOF
