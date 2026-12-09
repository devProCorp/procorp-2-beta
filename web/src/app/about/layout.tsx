import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Título de la pestaña y URL canónica: «Sobre nosotros» en el menú → /about/.
export const metadata: Metadata = {
    title: 'Sobre nosotros',
    description:
        'Quiénes somos: ingeniería de negocios con experiencia jurídica, operacional y financiera en Suiza, Colombia, Estados Unidos, España y Portugal desde 2008.',
    alternates: { canonical: '/about/' },
};

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
