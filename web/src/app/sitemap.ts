import type { MetadataRoute } from "next";
import { getAllPostIds } from "@/lib/wordpress";
import { getPaginasWp } from "@/lib/paginas-wp";
import { LINEAS } from "@/lib/como-te-ayudamos";

// Required by `output: "export"`: metadata routes must be resolved at build time.
export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.pro-corp.net";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/projects/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/legal-solutions/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/sustainable-growth/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/blog/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/elecciones-2026/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/como-te-ayudamos/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/about/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/contact/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const posts = await getAllPostIds();
    // Slug, not id: the sitemap must list the canonical URL of each article
    // (generateMetadata in journal/[id]) or Google gets contradictory signals.
    blogRoutes = posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug.trim() || post.id}/`,
      lastModified: new Date(post.modified),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));
  } catch {
    // Sitemap still works without a snapshot on disk
  }

  // Líneas de «¿Cómo te ayudamos?» y la página de automatizaciones.
  const ayudamosRoutes: MetadataRoute.Sitemap = LINEAS.map((l) => ({
    url: `${siteUrl}/como-te-ayudamos/${l.slug}/`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));
  ayudamosRoutes.push({ url: `${siteUrl}/automatizaciones/`, lastModified: now, changeFrequency: "monthly", priority: 0.8 });

  // Páginas heredadas de WordPress, ya servidas por el sitio nuevo.
  const paginasWp: MetadataRoute.Sitemap = getPaginasWp().map((p) => ({
    url: `${siteUrl}${p.ruta}`,
    lastModified: p.modificado ? new Date(`${p.modificado.replace(" ", "T")}Z`) : now,
    changeFrequency: "monthly" as const,
    priority: p.legal ? 0.3 : 0.7,
  }));

  return [...staticRoutes, ...ayudamosRoutes, ...paginasWp, ...blogRoutes];
}
