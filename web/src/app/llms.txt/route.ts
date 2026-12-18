// llms.txt (https://llmstxt.org): resumen del sitio para asistentes de IA.
// Se genera en el build desde src/lib/identidad.ts y LINEAS, para que una línea
// de negocio nueva o un cambio de foco llegue aquí sin editarlo a mano
// (antes era un archivo fijo en public/ que solo hablaba de lo sefardí).
import { DESCRIPCION_LARGA, NOMBRE, lineasVigentes } from "@/lib/identidad";

// Required by `output: "export"`.
export const dynamic = "force-static";

export function GET() {
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.pro-corp.net";
  const lineas = lineasVigentes(site)
    .map((l) => `- [${l.nombre}](${l.url})${l.descripcion ? `: ${l.descripcion}` : ""}`)
    .join("\n");

  const texto = `# ${NOMBRE}

> ${DESCRIPCION_LARGA}

PRO CORP se presenta como «PRO CORP Business Engineering». No confundir con otras empresas llamadas Procorp: el sitio oficial es ${site}/.

## Líneas de negocio

- [¿Cómo te ayudamos?](${site}/como-te-ayudamos/): todas las líneas en una página.
${lineas}
- [Automatizaciones](${site}/automatizaciones/)
- [Proyectos de inversión](${site}/projects/)
- [Latitud 58](${site}/projects/latitud-58/): edificio de vivienda VIS de 272 apartamentos en Chapinero (Cra. 13 # 58-61), Bogotá. Ventas proyectadas de $86.500 M, utilidad de $27.737 M antes de impuestos y capital inicial de $5.400 M por etapas; compra del proyecto, socio estratégico o préstamo.

## Soluciones legales

- [Soluciones legales y migratorias](${site}/legal-solutions/)
- [Nacionalidad sefardí en 2026: la vía ordinaria sigue sin dar señales de reactivación](${site}/blog/paralisis-en-resoluciones-de-nacionalidad-espanola-por-ley-sefardi/): cifras oficiales de expedientes recibidos, resueltos, pendientes y archivados.
- [Primera resolución judicial favorable en nacionalidad sefardí](${site}/blog/fallo-estimatorio-nacionalidad-sefardi/): caso ganado ante los tribunales.
- [Apellidos sefardíes](${site}/blog/apellidos-sefardies/)
- [Nacionalidad portuguesa por origen sefardí tras la reforma](${site}/blog/el-fin-del-acceso-sefardi-a-la-nacionalidad-portuguesa/)

## Datos

- [Estadísticas de nacionalidad española](${site}/estadisticas-espana/): solicitudes, concesiones y expedientes pendientes por residencia, Ley 12/2015 (sefardíes) y carta de naturaleza, con datos del Ministerio de Justicia.

## Empresa

- [Sobre nosotros](${site}/about/)
- [Contacto](${site}/contact/)

## Opcional

- [Blog: todos los artículos](${site}/blog/)
`;

  return new Response(texto, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
