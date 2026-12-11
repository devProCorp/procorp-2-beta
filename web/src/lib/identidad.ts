/**
 * Cómo se presenta PRO CORP ante buscadores e IA: una sola fuente para el
 * <title> y la descripción de la portada, el schema Organization y llms.txt.
 *
 * Si cambia el foco de la empresa o una línea de negocio, se cambia aquí (o en
 * LINEAS de como-te-ayudamos.ts) y el siguiente build lo lleva a todos lados.
 * `scripts/check-coherencia.mjs` impide publicar si alguno se queda atrás.
 * Origen: correo de Javier del 2026-12-10 (buscadores e IA mostraban páginas
 * y descripciones antiguas, centradas solo en la nacionalidad sefardí).
 */
import { LINEAS } from "@/lib/como-te-ayudamos";

export const NOMBRE = "PRO CORP";
export const MARCA = "Business Engineering";

/** Lo que debe aparecer siempre en título, descripción, schema y llms.txt. */
export const TERMINOS_OBLIGATORIOS = ["Ingeniería de negocios", MARCA] as const;

export const TITULO_PORTADA =
  "PRO CORP | Ingeniería de negocios (Business Engineering): IA, automatización, legal e inversión";

/** Meta description de la portada (≈160 caracteres: Google corta más allá). */
export const DESCRIPCION_CORTA =
  "Ingeniería de negocios (Business Engineering): gestión empresarial con IA, automatización de procesos, soluciones legales e inversión. Madrid, Bogotá y Houston desde 2008.";

/** Descripción larga: schema Organization y cabecera de llms.txt. */
export const DESCRIPCION_LARGA =
  "Firma de ingeniería de negocios (Business Engineering) con oficinas en Houston, Bogotá y Madrid desde 2008: gestión empresarial con IA, automatización de procesos, soluciones legales (nacionalidad española por origen sefardí, extranjería y ciudadanía europea) e inversión.";

/** Las líneas de negocio vigentes, tal como salen en el menú «¿Cómo te ayudamos?». */
export function lineasVigentes(siteUrl: string) {
  return LINEAS.map((l) => ({
    nombre: l.title,
    descripcion: l.desc,
    url: `${siteUrl}/como-te-ayudamos/${l.slug}/`,
  }));
}
