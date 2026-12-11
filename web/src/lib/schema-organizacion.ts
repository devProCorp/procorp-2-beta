/**
 * Datos estructurados de la entidad PRO CORP (schema.org), compartidos por el
 * layout y los artículos del blog. Los `@id` son estables: los artículos
 * apuntan a la organización por su `@id` en vez de repetirla.
 *
 * Todo lo que va aquí está a la vista en el sitio (oficinas de /contact/,
 * redes del pie). No añadir datos que no se muestren: Google exige que el
 * schema refleje el contenido visible.
 */
import { DESCRIPCION_LARGA, lineasVigentes } from "@/lib/identidad";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.pro-corp.net";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LegalService"],
        "@id": ORGANIZATION_ID,
        name: "PRO CORP",
        alternateName: ["Pro Corp", "PRO CORP Business Engineering", "Pro Corp Corporate Development"],
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/brand/Logo_PCP_Business_Engineering.png`,
        image: `${SITE_URL}/brand/Logo_PCP_Business_Engineering.png`,
        description: DESCRIPCION_LARGA,
        foundingDate: "2008",
        email: "info@pro-corp.net",
        knowsAbout: [
          "Ingeniería de negocios",
          "Gestión empresarial con inteligencia artificial",
          "Auditoría agéntica",
          "Plataformas de gestión para restaurantes",
          "Conexión comercial B2B",
          "Nacionalidad española por origen sefardí",
          "Ley 12/2015",
          "Extranjería en España",
          "Ciudadanía europea",
          "Nacionalidad portuguesa",
          "Automatización de procesos de negocio",
        ],
        areaServed: [
          { "@type": "Country", name: "España" },
          { "@type": "Country", name: "Colombia" },
          { "@type": "Country", name: "Estados Unidos" },
          { "@type": "Country", name: "Portugal" },
        ],
        address: [
          {
            "@type": "PostalAddress",
            streetAddress: "Calle Jorge Juan 30, Piso 1",
            postalCode: "28001",
            addressLocality: "Madrid",
            addressCountry: "ES",
          },
          {
            "@type": "PostalAddress",
            streetAddress: "Calle 127A #7-19, Oficina 301B, Centro Empresarial Acces",
            addressLocality: "Bogotá",
            addressCountry: "CO",
          },
          {
            "@type": "PostalAddress",
            streetAddress: "Neils Branch Dr",
            postalCode: "77077",
            addressLocality: "Houston",
            addressRegion: "TX",
            addressCountry: "US",
          },
        ],
        // Las líneas de «¿Cómo te ayudamos?»: cada una tiene página visible en el sitio.
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Líneas de negocio",
          itemListElement: lineasVigentes(SITE_URL).map((l) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: l.nombre, ...(l.descripcion && { description: l.descripcion }), url: l.url },
          })),
        },
        sameAs: [
          "https://www.linkedin.com/company/procorp-corporate-development",
          "https://www.instagram.com/pro.corp",
        ],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: "PRO CORP",
        inLanguage: "es",
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}

/** Serializa JSON-LD para un <script>; `<` escapado para que nada cierre la etiqueta. */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
