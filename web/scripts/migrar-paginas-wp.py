"""
Convierte páginas de WordPress (Elementor) en contenido estático para el sitio
nuevo: content/paginas-wp/<clave>.json con título, descripción, HTML limpio y
formularios de JotForm.

Entrada: un directorio con el HTML renderizado de cada página, tal como lo
sirve WordPress (nombre = ruta con "/" → "_"), y opcionalmente el JSON de
metadatos que devuelve WP-CLI (título, descripción de Yoast, fecha).

    python3 -m venv /tmp/v && /tmp/v/bin/pip install beautifulsoup4
    /tmp/v/bin/python scripts/migrar-paginas-wp.py <dir_html> <meta.json> content/paginas-wp

Qué hace con el HTML (apagado de WordPress, 2026-12-02):
  · Se queda con el contenido de la página (data-elementor-type wp-page,
    single-page o wp-post), sin cabecera, pie ni ventanas emergentes.
  · Quita los bloques que Elementor oculta en escritorio (duplicados para móvil).
  · Conserva solo etiquetas semánticas; div/span/section se desenvuelven.
  · Enlaces y fuentes de pro-corp.net pasan a rutas relativas. Las imágenes
    siguen en /wp-content/uploads/, que Apache sirve sin WordPress.
  · Los formularios de JotForm (script jsform o iframe) se anotan aparte por
    id y se insertan con un iframe en la plantilla.
"""
import json
import os
import re
import sys

from bs4 import BeautifulSoup, Comment, NavigableString

PERMITIDAS = {
    "h1", "h2", "h3", "h4", "h5", "h6", "p", "ul", "ol", "li", "a", "strong", "b",
    "em", "i", "br", "img", "table", "thead", "tbody", "tr", "th", "td",
    "blockquote", "figure", "figcaption", "iframe", "hr",
}
ATRIBUTOS = {"a": {"href"}, "img": {"src", "alt", "width", "height"}, "iframe": {"src", "title"}}
QUITAR = {"script", "style", "noscript", "svg", "form", "button", "input", "select", "textarea", "link", "meta"}
DOMINIO = re.compile(r"^https?://(www\.)?pro-corp\.net", re.I)
JOTFORM = re.compile(r"(?:form\.jotform\.com|jotform\.com)/(?:jsform/)?(\d{12,16})")
# Visor PDF de Elementor: viewer.html?file=<pdf>. El PDF sigue en uploads.
PDF_VISOR = re.compile(r"viewer\.html\?file=(https?://[^\"'&\s]+?\.pdf)")
TITULOS = {"h1", "h2", "h3", "h4", "h5", "h6"}


def relativo(url: str) -> str:
    url = url.strip()
    return DOMINIO.sub("", url) or "/"


def limpiar(html: str):
    sopa = BeautifulSoup(html, "html.parser")
    jotforms = list(dict.fromkeys(JOTFORM.findall(html)))
    pdfs = [relativo(u) for u in dict.fromkeys(PDF_VISOR.findall(html))]

    zonas = sopa.select('[data-elementor-type="wp-page"], [data-elementor-type="single-page"], [data-elementor-type="wp-post"]')
    raiz = zonas[0] if zonas else (sopa.find("main") or sopa.body or sopa)

    for c in raiz.find_all(string=lambda t: isinstance(t, Comment)):
        c.extract()
    for t in raiz.find_all(QUITAR):
        t.decompose()
    for t in raiz.select(".elementor-hidden-desktop, .elementor-location-popup, .screen-reader-text"):
        t.decompose()

    # Pestañas y acordeones: la fila de títulos de escritorio se quita y cada
    # título (versión móvil o de acordeón) pasa a <h3> delante de su contenido.
    for t in raiz.select(".elementor-tabs-wrapper"):
        t.decompose()
    for t in raiz.select(".elementor-tab-mobile-title, .elementor-tab-title, .elementor-toggle-title"):
        t.name = "h3"
        t.attrs = {}
    # Controles de carrusel (Previous/Next, puntos de paginación).
    for t in raiz.select(".elementor-swiper-button, .swiper-pagination, .swiper-button-prev, .swiper-button-next"):
        t.decompose()

    # Trozos de un mismo título en elementos distintos («Demanda» + «Sefardí»):
    # un espacio detrás de cada uno para que no se peguen al desenvolverlos.
    for t in raiz.select("h1 span, h2 span, h3 span, h4 span, h1 div, h2 div, h3 div, h4 div"):
        t.append(" ")

    # Imágenes con carga diferida: la fuente real va en data-*.
    for img in raiz.find_all("img"):
        for k in ("data-lazy-src", "data-src", "data-orig-file"):
            if img.get(k):
                img["src"] = img[k]
                break
        if not img.get("src") or img["src"].startswith("data:"):
            img.decompose()

    for t in list(raiz.find_all(True)):
        if t.name not in PERMITIDAS:
            t.unwrap()
            continue
        if t.name == "h1":
            t.name = "h2"  # el <h1> lo pone la plantilla con el título de la página
        permitidos = ATRIBUTOS.get(t.name, set())
        t.attrs = {k: v for k, v in t.attrs.items() if k in permitidos}
        if t.name == "a":
            href = (t.get("href") or "").strip()
            if not href or href == "#" or href.startswith("javascript:"):
                t.unwrap()
                continue
            t["href"] = relativo(href)
        if t.name == "img":
            t["src"] = relativo(t["src"])
            t["loading"] = "lazy"
        if t.name == "iframe":
            src = t.get("src", "")
            if not re.search(r"youtube\.com|youtube-nocookie\.com|player\.vimeo\.com|google\.com/maps", src):
                t.decompose()

    # Fuera elementos vacíos (varias pasadas: vaciar uno puede vaciar a su padre).
    for _ in range(4):
        for t in raiz.find_all(True):
            if t.name in {"img", "br", "hr", "iframe"}:
                continue
            if not t.get_text(strip=True) and not t.find(["img", "iframe"]):
                t.decompose()

    # Títulos que Elementor parte en dos («¿Qué es la» + «Golden Visa?»): se unen
    # dos títulos seguidos del mismo nivel solo si el primero acaba en una palabra
    # de enlace o el segundo empieza en minúscula.
    for t in list(raiz.find_all(sorted(TITULOS))):
        sig = t.find_next_sibling()
        while (
            sig is not None and sig.name == t.name
            and not re.search(r"[.?!:;]\s*$", t.get_text())
            and len(t.get_text()) + len(sig.get_text()) < 120
            and (
                re.search(r"\b(la|el|los|las|de|del|por|en|y|a|al|para|con|tu|tus|su|sus|un|una)\s*$", t.get_text().strip(), re.I)
                or re.match(r"\s*[a-záéíóúñ]", sig.get_text())
            )
        ):
            t.append(" ")
            for n in list(sig.contents):
                t.append(n)
            sig.decompose()
            sig = t.find_next_sibling()

    # Texto suelto (resto de un div desenvuelto) → párrafo.
    for nodo in list(raiz.children):
        if isinstance(nodo, NavigableString) and nodo.strip():
            p = sopa.new_tag("p")
            nodo.replace_with(p)
            p.string = nodo.strip()

    salida = raiz.decode_contents() if hasattr(raiz, "decode_contents") else str(raiz)
    salida = salida.replace("\u200b", "").replace("\ufeff", "")
    salida = re.sub(r"\s+\n", "\n", salida)
    salida = re.sub(r"\n{2,}", "\n", salida)
    salida = re.sub(r"[ \t]{2,}", " ", salida).strip()
    # Espacios justo tras abrir o antes de cerrar un bloque (no entre etiquetas en línea).
    bloque = r"(?:p|li|a|h[1-6]|td|th|figcaption|blockquote)"
    salida = re.sub(rf"(<{bloque}(?:\s[^>]*)?>)\s+", r"\1", salida)
    salida = re.sub(rf"\s+(</{bloque}>)", r"\1", salida)
    return salida, jotforms, pdfs


def main(dir_html: str, meta_json: str, destino: str) -> None:
    meta = {m["ruta"]: m for m in json.load(open(meta_json, encoding="utf-8"))}
    os.makedirs(destino, exist_ok=True)
    for nombre in sorted(os.listdir(dir_html)):
        if not nombre.endswith(".html"):
            continue
        ruta = nombre[:-5].replace("_", "/")
        html = open(os.path.join(dir_html, nombre), encoding="utf-8", errors="ignore").read()
        cuerpo, jotforms, pdfs = limpiar(html)
        m = meta.get(ruta, {})
        titulo_html = BeautifulSoup(html, "html.parser").title
        clave = ruta.strip("/").replace("/", "__")
        datos = {
            "ruta": ruta,
            "titulo": m.get("titulo") or (titulo_html.get_text().split(" - ")[0].strip() if titulo_html else ruta),
            "descripcion": (m.get("descripcion") or "").strip(),
            "modificado": m.get("modificado"),
            "jotforms": jotforms,
            "pdfs": pdfs,
            "html": cuerpo,
        }
        with open(os.path.join(destino, clave + ".json"), "w", encoding="utf-8") as f:
            json.dump(datos, f, ensure_ascii=False, indent=1)
        print(f"{len(cuerpo):>7}  jotform={','.join(jotforms) or '-':<17} pdf={len(pdfs)} {ruta}")


if __name__ == "__main__":
    main(*sys.argv[1:4])
