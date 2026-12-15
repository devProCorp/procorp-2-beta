import type { MetadataRoute } from "next";
import { getAllPostIds } from "@/lib/wordpress";
import { getPaginasWp } from "@/lib/paginas-wp";
import { LINEAS } from "@/lib/como-te-ayudamos";
import { execFileSync } from "node:child_process";

/**
 * Fecha del último commit que tocó estas rutas (en src/). Con `new Date()` todas
 * las páginas decían «cambiada hoy» en cada despliegue y Google deja de fiarse
 * de lastmod; con la fecha real, buscadores e IA saben qué revisar primero y
 * scripts/indexnow.mjs avisa solo de lo que cambió (2026-12-10).
 * Sin git (o sin historia) vuelve a la fecha del build.
 */
function fechaGit(...rutas: string[]): Date {
  try {
    const iso = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...rutas.map((r) => `src/${r}`)], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return iso ? new Date(iso) : new Date();
  } catch {
    return new Date();
  }
}

// Required by `output: "export"`: metadata routes must be resolved at build time.
export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.pro-corp.net";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: fechaGit("app/page.tsx", "app/layout.tsx", "components/home", "lib/identidad.ts", "lib/como-te-ayudamos.ts"),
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
      // Teaser estático de Latitud 58 (public/projects/latitud-58/index.html).
      url: `${siteUrl}/projects/latitud-58/`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/legal-solutions/`,
      lastModified: fechaGit("app/legal-solutions"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/sustainable-growth/`,
      lastModified: fechaGit("app/sustainable-growth"),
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
      lastModified: fechaGit("app/como-te-ayudamos", "lib/como-te-ayudamos.ts"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/about/`,
      lastModified: fechaGit("app/about"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/contact/`,
      lastModified: fechaGit("app/contact"),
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
  const fechaLineas = fechaGit("app/como-te-ayudamos", "lib/como-te-ayudamos.ts");
  const ayudamosRoutes: MetadataRoute.Sitemap = LINEAS.map((l) => ({
    url: `${siteUrl}/como-te-ayudamos/${l.slug}/`,
    lastModified: fechaLineas,
    changeFrequency: "monthly",
    priority: 0.8,
  }));
  ayudamosRoutes.push({ url: `${siteUrl}/automatizaciones/`, lastModified: fechaGit("app/automatizaciones"), changeFrequency: "monthly", priority: 0.8 });

  // Páginas heredadas de WordPress, ya servidas por el sitio nuevo.
  const paginasWp: MetadataRoute.Sitemap = getPaginasWp().map((p) => ({
    url: `${siteUrl}${p.ruta}`,
    lastModified: p.modificado ? new Date(`${p.modificado.replace(" ", "T")}Z`) : now,
    changeFrequency: "monthly" as const,
    priority: p.legal ? 0.3 : 0.7,
  }));

  return [...staticRoutes, ...ayudamosRoutes, ...paginasWp, ...blogRoutes];
}
