#!/usr/bin/env node
// Avisa por IndexNow (Bing, que alimenta ChatGPT Search y Copilot; Yandex,
// Seznam, Naver) de las URL que cambiaron, tras publicar pro-corp.net.
// Google no usa IndexNow: para él cuentan el sitemap con lastmod real y
// Search Console.
//
// Elige las URL del sitemap del build (out/sitemap.xml) con lastmod de los
// últimos N días, más la portada y llms.txt.
//
// Uso:
//   node scripts/indexnow.mjs --dry-run       # solo lista lo que enviaría
//   node scripts/indexnow.mjs --dias 3        # envía (por defecto 2 días)
//
// La clave es pública por diseño: el buscador la comprueba en
// https://www.pro-corp.net/<clave>.txt (public/<clave>.txt).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const KEY = "f67a6857c4ee0f08c18edd390244a223";
const HOST = "www.pro-corp.net";
const SITE = `https://${HOST}`;
const web = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const iDias = args.indexOf("--dias");
const dias = iDias >= 0 ? Number(args[iDias + 1]) : 2;

const sitemap = fs.readFileSync(path.join(web, "out/sitemap.xml"), "utf8");
const desde = Date.now() - dias * 86400000;
const urls = new Set([`${SITE}/`, `${SITE}/llms.txt`]);
for (const m of sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) {
  if (Date.parse(m[2]) >= desde) urls.add(m[1] === SITE ? `${SITE}/` : m[1]);
}
const urlList = [...urls].filter((u) => u.startsWith(SITE)).slice(0, 10000);
console.log(`IndexNow: ${urlList.length} URL con cambios en los últimos ${dias} días.`);
if (dryRun) {
  urlList.forEach((u) => console.log("  " + u));
  process.exit(0);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
// 200 y 202 = aceptado. 403 = la clave aún no está publicada; 422 = URL de otro host.
console.log(`IndexNow respondió ${res.status} ${res.statusText}`);
process.exit(res.status === 200 || res.status === 202 ? 0 : 1);
