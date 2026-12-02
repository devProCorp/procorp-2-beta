import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PaginaWp from '@/components/paginas-wp/PaginaWp';
import { getPaginaWp, getPaginasWp } from '@/lib/paginas-wp';

// Páginas heredadas de WordPress en su URL original (ver src/lib/paginas-wp.ts).
// Las rutas propias del sitio (about, blog, solutions…) son más específicas y
// tienen prioridad; aquí solo entran las de content/paginas-wp/.
export const dynamicParams = false;

interface Props {
  params: Promise<{ ruta: string[] }>;
}

export function generateStaticParams() {
  return getPaginasWp().map((p) => ({ ruta: p.ruta.split('/').filter(Boolean) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pagina = getPaginaWp((await params).ruta);
  if (!pagina) return {};
  return {
    title: pagina.titulo,
    description: pagina.descripcion,
    alternates: { canonical: pagina.ruta },
    openGraph: { type: 'website', locale: 'es_ES', url: pagina.ruta, title: pagina.titulo, description: pagina.descripcion },
  };
}

export default async function Pagina({ params }: Props) {
  const pagina = getPaginaWp((await params).ruta);
  if (!pagina) notFound();
  return <PaginaWp pagina={pagina} />;
}
