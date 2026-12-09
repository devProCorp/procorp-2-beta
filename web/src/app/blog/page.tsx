import type { Metadata } from "next";
import { Suspense } from "react";
import JournalHeader from "@/components/journal/JournalHeader";
import JournalBrowser from "@/components/journal/JournalBrowser";
import NewsletterSection from "@/components/journal/NewsletterSection";
import { fetchPublishedPostsForBuild } from "@/lib/journal-live";
import { stripHtml } from "@/lib/wordpress-presentation";

// JournalBrowser fetches everything live from Supabase on mount, so the
// listing never shows stale content that then jumps to the real thing. Only
// the folded archive below is written at build time, for crawlers. See
// docs/decisions/0004-journal-live-fetch.md.
export const metadata: Metadata = { alternates: { canonical: "/blog/" } };

/**
 * Archivo con un enlace a cada artículo, escrito en el HTML del build. El
 * listado de arriba se carga en el navegador, y los buscadores y asistentes de
 * IA que no ejecutan JavaScript no veían ningún enlace a los artículos
 * (informe SEO/GEO 2026-12-02, TEC-04). Va plegado para no duplicar el listado;
 * si Supabase falla en el build, no aparece.
 */
async function ArchivoArticulos() {
  const posts = [...(await fetchPublishedPostsForBuild().catch(() => []))].sort((a, b) =>
    a.date < b.date ? 1 : -1,
  );
  if (posts.length === 0) return null;
  return (
    <details className="mt-16 border-t border-white/10 pt-8 font-ui">
      <summary className="cursor-pointer text-sm font-bold uppercase tracking-widest text-white/60 hover:text-white">
        Archivo: todos los artículos ({posts.length})
      </summary>
      <ul className="mt-6 grid gap-x-10 gap-y-2 md:grid-cols-2">
        {posts.map((post) => (
          <li key={post.id} className="text-sm leading-snug">
            <a href={`/blog/${post.slug.trim() || post.id}/`} className="text-white/70 hover:text-primary-light">
              {stripHtml(post.title.rendered)}
            </a>{" "}
            <time dateTime={post.date} className="text-white/40">
              {new Date(post.date).toLocaleDateString("es-ES", { year: "numeric", month: "short", day: "numeric" })}
            </time>
          </li>
        ))}
      </ul>
    </details>
  );
}

export default function Journal() {
  return (
    <main className="min-h-screen bg-background-dark pb-20">
      <div className="w-full max-w-[1440px] mx-auto px-4 md:px-10 lg:px-20 py-8">
        <JournalHeader />

        <Suspense fallback={null}>
          <JournalBrowser />
        </Suspense>

        <ArchivoArticulos />

        <NewsletterSection />
      </div>
    </main>
  );
}
