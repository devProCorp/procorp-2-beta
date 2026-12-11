import type { MetadataRoute } from "next";

// Required by `output: "export"`: metadata routes must be resolved at build time.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.pro-corp.net";

  // Staging deploys (beta subdomain) must stay out of the index: the journal is
  // a snapshot of the WordPress site on www.pro-corp.net, so letting crawlers in
  // would put the two copies in competition for the same content.
  if (process.env.NEXT_PUBLIC_NOINDEX === "1") {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }

  // Fuera /api/ y las vistas internas del blog. /_next/ no se bloquea: guarda el CSS y el JS que Google
  // necesita para renderizar la página. Los asistentes de IA que buscan y citan
  // fuentes se declaran aparte para que la política sea explícita (informe
  // SEO/GEO del 2026-12-02).
  //
  // Rastreadores que SOLO recogen contenido para entrenar modelos: fuera de todo
  // el sitio (decisión de Christian, 2026-12-11). No afecta a la búsqueda ni a
  // que los asistentes citen el sitio, que usan los agentes de arriba.
  // Google-Extended NO se bloquea a propósito: además de entrenamiento controla
  // el «grounding» de Gemini (que responda basándose en nuestras páginas), y
  // bloquearlo dejaría a Gemini sin pro-corp.net. Applebot y Amazonbot tampoco:
  // alimentan Siri/Spotlight y Alexa; su variante de entrenamiento es la «-Extended».
  const entrenamiento = [
    "GPTBot",
    "ClaudeBot",
    "anthropic-ai",
    "CCBot",
    "Applebot-Extended",
    "Meta-ExternalAgent",
    "Bytespider",
    "cohere-training-data-crawler",
    "cohere-ai",
    "Diffbot",
    "omgili",
  ];
  const disallow = ["/api/", "/blog/preview/", "/blog/live-fallback/"];
  return {
    rules: [
      {
        userAgent: [
          "OAI-SearchBot",
          "ChatGPT-User",
          "Claude-SearchBot",
          "Claude-User",
          "PerplexityBot",
          "Perplexity-User",
          "Bingbot",
          "Googlebot",
        ],
        allow: "/",
        disallow,
      },
      { userAgent: entrenamiento, disallow: "/" },
      { userAgent: "*", allow: "/", disallow },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
