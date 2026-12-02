import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Título de la pestaña y URL canónica: «Contacto» en el menú → /contact/.
export const metadata: Metadata = {
    title: 'Contacto',
    description:
        'Contacte con PRO CORP: oficinas en Madrid (Calle Jorge Juan 30), Bogotá (Calle 127A) y Houston. Asesoría legal, migratoria y de inversión.',
    alternates: { canonical: '/contact/' },
};

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
