import Link from 'next/link';
import PaginaLegal from '@/components/legal/PaginaLegal';
import VisorPdf from '@/components/legal/VisorPdf';
import FormularioJotform from './FormularioJotform';
import type { PaginaWp as Datos } from '@/lib/paginas-wp';

/**
 * Plantilla de las páginas heredadas de WordPress (ver src/lib/paginas-wp.ts).
 * El HTML viene limpio del script de migración y es contenido propio del repo.
 */
export default function PaginaWp({ pagina }: { pagina: Datos }) {
  if (pagina.legal) {
    return (
      <PaginaLegal titulo={pagina.titulo} ancho>
        {pagina.pdfs.map((url) => (
          <VisorPdf key={url} url={url} titulo={pagina.titulo} />
        ))}
      </PaginaLegal>
    );
  }

  return (
    <main className="min-h-screen bg-background-dark pt-32 pb-20 px-6">
      <article className="max-w-[48rem] mx-auto">
        <Link
          href="/legal-solutions/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50 hover:text-primary transition-colors font-ui mb-12"
        >
          <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_back</span>
          Soluciones legales
        </Link>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter font-display text-white leading-[1.02] mb-10">
          {pagina.titulo}
        </h1>

        {pagina.html && (
          <div className="wp-content pagina-wp max-w-none font-ui" dangerouslySetInnerHTML={{ __html: pagina.html }} />
        )}

        {pagina.jotforms.map((id) => (
          <section key={id} aria-label="Formulario" className="mt-14">
            <FormularioJotform id={id} titulo={`Formulario: ${pagina.titulo}`} />
          </section>
        ))}
      </article>
    </main>
  );
}
