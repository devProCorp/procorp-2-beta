#!/usr/bin/env node
// Guarda de coherencia para buscadores e IA (2026-12-10, correo de Javier).
// Revisa el build (out/) antes de publicar: la portada, el schema Organization,
// llms.txt y el sitemap deben decir lo mismo y nombrar TODAS las líneas de
// «¿Cómo te ayudamos?». Si una línea nueva no llega a alguno, no se publica.
//
// Uso: node scripts/check-coherencia.mjs [carpeta-out]   (sale 1 si algo falla)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const web = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.resolve(process.argv[2] ?? path.join(web, "out"));
const SITE = "https://www.pro-corp.net";

// Términos y líneas salen del código fuente, no de una lista duplicada aquí.
const identidad = fs.readFileSync(path.join(web, "src/lib/identidad.ts"), "utf8");
const terminos = ["Ingeniería de negocios", "Business Engineering"];
for (const t of terminos) {
  if (!identidad.includes(t)) throw new Error(`identidad.ts ya no contiene «${t}»: actualiza este script.`);
}
const fuenteLineas = fs.readFileSync(path.join(web, "src/lib/como-te-ayudamos.ts"), "utf8");
const slugs = [...fuenteLineas.matchAll(/^\s{8}slug:\s*'([^']+)'/gm)].map((m) => m[1]);
if (slugs.length === 0) throw new Error("No se encontraron líneas en como-te-ayudamos.ts.");

// URLs retiradas que no deben volver a publicarse ni a listarse.
const RETIRADAS = ["/oportunidades-de-inversion/"];

const fallos = [];
const ok = (cond, msg) => {
  console.log(`  ${cond ? "✓" : "✗"} ${msg}`);
  if (!cond) fallos.push(msg);
};
const leer = (rel) => {
  const f = path.join(out, rel);
  return fs.existsSync(f) ? fs.readFileSync(f, "utf8") : "";
};
const contieneTodo = (texto, lista) => lista.filter((t) => !texto.toLowerCase().includes(t.toLowerCase()));

const home = leer("index.html");
const titulo = home.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
const descripcion = home.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";

console.log("→ Portada");
ok(titulo && contieneTodo(titulo, terminos).length === 0, `título con ${terminos.join(" y ")}`);
ok(descripcion && contieneTodo(descripcion, terminos).length === 0, `descripción con ${terminos.join(" y ")}`);
ok(descripcion.length > 0 && descripcion.length <= 170, `descripción de ${descripcion.length} caracteres (≤170)`);

console.log("→ Schema Organization");
let org = null;
for (const m of home.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
  try {
    const d = JSON.parse(m[1]);
    org ??= (d["@graph"] ?? [d]).find((n) => String(n["@type"]).includes("Organization"));
  } catch {
    ok(false, "un bloque JSON-LD no es JSON válido");
  }
}
ok(Boolean(org), "Organization presente");
if (org) {
  ok(contieneTodo(org.description ?? "", terminos).length === 0, "descripción del schema con los términos");
  const servicios = (org.hasOfferCatalog?.itemListElement ?? []).map((o) => o.itemOffered?.url ?? "");
  const faltan = slugs.filter((s) => !servicios.includes(`${SITE}/como-te-ayudamos/${s}/`));
  ok(faltan.length === 0, `todas las líneas en el schema${faltan.length ? ` (faltan: ${faltan.join(", ")})` : ""}`);
}

console.log("→ llms.txt");
const llms = leer("llms.txt");
ok(llms.length > 0, "llms.txt existe");
ok(contieneTodo(llms, terminos).length === 0, "llms.txt con los términos");
{
  const faltan = slugs.filter((s) => !llms.includes(`${SITE}/como-te-ayudamos/${s}/`));
  ok(faltan.length === 0, `todas las líneas en llms.txt${faltan.length ? ` (faltan: ${faltan.join(", ")})` : ""}`);
}

console.log("→ Sitemap");
const sitemap = leer("sitemap.xml");
{
  const faltan = slugs.filter((s) => !sitemap.includes(`${SITE}/como-te-ayudamos/${s}/`));
  ok(faltan.length === 0, `todas las líneas en el sitemap${faltan.length ? ` (faltan: ${faltan.join(", ")})` : ""}`);
  const vuelven = RETIRADAS.filter((r) => sitemap.includes(`<loc>${SITE}${r}</loc>`) || fs.existsSync(path.join(out, r)));
  ok(vuelven.length === 0, `ninguna URL retirada publicada${vuelven.length ? ` (${vuelven.join(", ")})` : ""}`);
}

if (fallos.length) {
  console.error(`\n✗ ${fallos.length} incoherencia(s): buscadores e IA recibirían información distinta según la página.`);
  process.exit(1);
}
console.log(`\n  Coherente: ${slugs.length} líneas en portada, schema, llms.txt y sitemap.`);
