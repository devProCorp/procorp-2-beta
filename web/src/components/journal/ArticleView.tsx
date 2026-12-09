import Image from "next/image";
import Link from "next/link";
import RelatedArticles from "./RelatedArticles";
import InvestCta from "./InvestCta";
import LegalCta from "./LegalCta";
import ArticleTracker from "./ArticleTracker";
import { T, CategoryName, PostDate } from "./Txt";
import {
  getFeaturedImageUrl,
  getFeaturedImageAlt,
  getPostCategories,
  getPostAuthor,
  stripHtml,
  type WPPost,
} from "@/lib/wordpress-presentation";
import { articleJsonLd } from "@/lib/og/journal-cards";
import { getAuthorDetails } from "@/lib/journal-authors";
import { jsonLdScript } from "@/lib/schema-organizacion";

// Categorías jurídicas: cierran con la consulta legal, no con la de inversión.
const LEGAL_CATEGORIES = new Set([
  "nacionalidad-espanola-por-origen-sefardi",
  "ciudadania-europea",
  "emigrar-a-espana",
  "emigrar-a-portugal",
  "vivir-en-europa",
]);

/**
 * Article body, shared by the prebuilt /journal/[slug] page and the live
 * fallback at /journal/_live (posts published after the last deploy — see
 * docs/decisions/0004-journal-live-fetch.md). Pure presentation: both
 * callers are responsible for fetching `post` and handling the not-found case.
 * `related` is the pool of candidates for the recommendations at the end
 * (see pickRecommendationPool); the browser picks three of them.
 */
export default function ArticleView({
  post,
  related = [],
}: {
  post: WPPost;
  related?: WPPost[];
}) {
  const imageUrl = getFeaturedImageUrl(post, "large");
  const imageAlt = getFeaturedImageAlt(post);
  const categories = getPostCategories(post);
  const author = getPostAuthor(post);
  const authorDetails = author ? getAuthorDetails(author.name) : null;
  const esArticuloLegal = categories.some((cat) => LEGAL_CATEGORIES.has(cat.slug));

  return (
    <main className="min-h-screen bg-background-dark pt-32 pb-20 px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          // Misma plantilla para todos los artículos: el schema heredado de
          // Yoast (`seo_schema`) traía @id de las URL de WordPress y autores
          // incoherentes con el sitio nuevo. `<` escapado en jsonLdScript.
          __html: jsonLdScript(articleJsonLd(post)),
        }}
      />
      <article className="max-w-[42rem] mx-auto">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50 hover:text-primary transition-colors font-ui mb-12"
        >
          <span className="material-symbols-outlined text-base">
            arrow_back
          </span>
          <T k="journal.eyebrow" />
        </Link>

        {/* Categories */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-3 mb-6">
            {categories.map((cat) => (
              <span
                key={cat.id}
                className="text-xs font-bold uppercase tracking-widest text-primary font-ui"
              >
                <CategoryName slug={cat.slug} name={cat.name} />
              </span>
            ))}
          </div>
        )}

        {/* Title */}
        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter uppercase font-display text-white leading-[0.95] mb-6"
          dangerouslySetInnerHTML={{ __html: post.title.rendered }}
        />

        {/* Author + Date */}
        <div className="flex items-center gap-4 mb-12">
          {author && (
            <div className="flex items-center gap-3">
              {author.avatar_urls["96"] && (
                <Image
                  src={author.avatar_urls["96"]}
                  alt={author.name}
                  width={40}
                  height={40}
                  className="rounded-full ring-2 ring-white/10"
                />
              )}
              <div>
                <span className="block text-sm font-semibold text-white font-ui">
                  {author.name}
                </span>
                {authorDetails ? (
                  <span className="block text-xs text-white/60 font-ui">
                    <T k={authorDetails.role} /> · <T k={authorDetails.office} />
                  </span>
                ) : (
                  author.description && (
                    <span className="block text-xs text-white/40 font-ui">
                      {author.description}
                    </span>
                  )
                )}
              </div>
            </div>
          )}
          {author && (
            <span className="w-px h-8 bg-white/15 hidden sm:block" />
          )}
          <time className="text-sm text-white/40 font-ui uppercase tracking-widest">
            <PostDate date={post.date} />
          </time>
        </div>

        {/* Featured image */}
        {imageUrl && (
          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-xl bg-white/10 mb-14">
            <Image
              src={imageUrl}
              alt={imageAlt || stripHtml(post.title.rendered)}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 672px"
              priority
            />
          </div>
        )}

        {/* Content */}
        <div
          className="wp-content max-w-none font-ui"
          dangerouslySetInnerHTML={{ __html: post.content.rendered }}
        />
        <div id="fin-del-articulo" aria-hidden="true" />
        <ArticleTracker id={post.id} categories={post.categories} />

        {esArticuloLegal ? <LegalCta /> : <InvestCta slug={post.slug} postId={post.id} />}
      </article>

      <RelatedArticles post={post} pool={related} />

      {/* Bottom nav */}
      <div className="max-w-[42rem] mx-auto">
        <div className="border-t border-white/10 mt-20 pt-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white/50 hover:text-primary transition-colors font-ui"
          >
            <span className="material-symbols-outlined text-base">
              arrow_back
            </span>
            <T k="journal.back" />
          </Link>
        </div>
      </div>
    </main>
  );
}
