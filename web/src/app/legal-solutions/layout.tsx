import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Título de la pestaña y URL canónica: «Soluciones Legales» en el menú → /legal-solutions/.
export const metadata: Metadata = {
    title: 'Soluciones legales y migratorias',
    description:
        'Asesoría legal para migrar y residir en España y Portugal: arraigo social y familiar, tarjeta de familiar comunitario, residencia no lucrativa, nómada digital e inversión.',
    alternates: { canonical: '/legal-solutions/' },
};

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
