"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

/**
 * Cierre de los artículos jurídicos (nacionalidad, extranjería, ciudadanía
 * europea): invita a consultar el caso en /contact/ en lugar del diagnóstico
 * de inversión, que diluía la entidad legal del contenido (informe SEO/GEO
 * 2026-12-02). Sin seguimiento: article-engagement solo admite "invest".
 */
export default function LegalCta() {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="consulta-legal-pro-corp"
      className="mt-16 rounded-xl border border-white/10 bg-white/[0.03] p-6 md:p-10"
    >
      <h2
        id="consulta-legal-pro-corp"
        className="font-ui text-2xl md:text-3xl font-bold tracking-tight text-white leading-tight"
      >
        {t("journal.legal.title")}
      </h2>
      <p className="font-ui mt-4 text-base md:text-lg leading-relaxed text-white/75">
        {t("journal.legal.text")}
      </p>
      <Link
        href="/contact/"
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary hover:bg-primary-light px-6 py-3 text-sm font-bold text-white transition-colors font-ui"
      >
        {t("journal.legal.button")}
        <span className="material-symbols-outlined text-base" aria-hidden="true">
          arrow_forward
        </span>
      </Link>
    </section>
  );
}
