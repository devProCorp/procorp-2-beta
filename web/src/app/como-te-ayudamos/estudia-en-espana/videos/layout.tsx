import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Página TEMPORAL para comparar las 3 propuestas de video de Europa 2027.
// No se indexa ni está en el sitemap; se borra cuando se elija una.
export const metadata: Metadata = {
    title: 'Videos de Estudia en España · Vista previa',
    robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
