import fs from "node:fs";
import path from "node:path";

/**
 * Páginas heredadas de WordPress, migradas como contenido estático
 * (content/paginas-wp/, generado con scripts/migrar-paginas-wp.py el
 * 2026-12-02). Se sirven en su URL original con la plantilla PaginaWp, así que
 * en cuanto se despliegan Apache sirve la carpeta del sitio nuevo y WordPress
 * deja de atenderlas. Ver docs/apagado-wordpress-2026-12-02.md.
 *
 * Solo para el build (lee el disco): no importar desde componentes de cliente.
 */
export interface PaginaWp {
  ruta: string;
  titulo: string;
  descripcion: string;
  modificado: string | null;
  jotforms: string[];
  pdfs: string[];
  html: string;
  /** Texto legal: se muestra con el marco de las páginas legales. */
  legal: boolean;
}

const DIRECTORIO = path.join(process.cwd(), "content", "paginas-wp");

// Títulos visibles: los de WordPress eran a veces el slug («Contacto-pcp»).
const TITULOS: Record<string, string> = {
  "/asesoria/": "Asesoría",
  "/contacto-pcp/": "Contacto",
  "/residencia-no-lucrativa-form/": "Residencia no lucrativa: formulario",
  "/procorp-en-world-law-congress/": "PRO CORP en el World Law Congress",
  "/pro-corp-en-la-prensa/": "PRO CORP en la prensa",
  "/nacionalidad-espanola-rapida/": "Agiliza tu trámite de nacionalidad española",
  "/pro-corp-sas/soluciones-legales-y-comunitarias/ley-de-memoria-democratica/": "Ley de Memoria Democrática",
  "/pro-corp-sas/soluciones-legales-y-comunitarias/nacionalidad-europea-por-ley-sefardi/": "Nacionalidad europea por Ley Sefardí",
  "/pro-corp-sas/soluciones-legales-y-comunitarias/nacionalidad-europea-por-ley-sefardi/espana/": "Nacionalidad española por origen sefardí",
  "/pro-corp-sas/soluciones-legales-y-comunitarias/nacionalidad-europea-por-ley-sefardi/portugal/": "Nacionalidad portuguesa por origen sefardí",
  "/terminos-y-condiciones-estudio-de-viabilidad-genealogica/": "Términos y condiciones del estudio de viabilidad genealógica",
};

const LEGALES = new Set([
  "/terminos-informe-genealogico-fjce/",
  "/terminos-y-condiciones-estudio-de-viabilidad-genealogica/",
]);

const texto = (html: string) =>
  html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();

function normalizar(bruto: Omit<PaginaWp, "legal">): PaginaWp {
  const titulo = TITULOS[bruto.ruta] ?? bruto.titulo;
  // Si el contenido abre con un título igual al de la página, sobra: la
  // plantilla ya pone el <h1>.
  const primer = bruto.html.match(/^\s*<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/);
  const html =
    primer && texto(primer[1]).toLowerCase() === titulo.toLowerCase()
      ? bruto.html.slice(primer[0].length)
      : bruto.html;
  const primerParrafo = texto(html.match(/<p[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? "");
  const descripcion =
    bruto.descripcion ||
    (primerParrafo.length > 155 ? `${primerParrafo.slice(0, 152).trimEnd()}…` : primerParrafo) ||
    `${titulo}. PRO CORP: asesoría legal y migratoria en Madrid, Bogotá y Houston.`;
  return { ...bruto, titulo, html, descripcion, legal: LEGALES.has(bruto.ruta) };
}

let cache: PaginaWp[] | null = null;

export function getPaginasWp(): PaginaWp[] {
  cache ??= fs
    .readdirSync(DIRECTORIO)
    .filter((f) => f.endsWith(".json"))
    .map((f) => normalizar(JSON.parse(fs.readFileSync(path.join(DIRECTORIO, f), "utf8"))));
  return cache;
}

export function getPaginaWp(segmentos: string[]): PaginaWp | null {
  const ruta = `/${segmentos.map(decodeURIComponent).join("/")}/`;
  return getPaginasWp().find((p) => p.ruta === ruta) ?? null;
}
