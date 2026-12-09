import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Título de la pestaña y URL canónica: «Proyectos» en el menú → /projects/.
export const metadata: Metadata = {
    title: 'Proyectos de inversión',
    description:
        'Proyectos de inversión estructurados por PRO CORP: oportunidades abiertas, fichas de cada proyecto y acompañamiento legal de la inversión.',
    alternates: { canonical: '/projects/' },
};

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
