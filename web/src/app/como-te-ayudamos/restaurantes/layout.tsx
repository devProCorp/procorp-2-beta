import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Línea PRO CORP Restauración: la plataforma Kitchen Bridge como servicio.
export const metadata: Metadata = {
    title: 'Plataforma de restauración',
    description: 'Kiosco, TPV, cocina en tiempo real, web y app con tu marca, delivery, fidelización y KPIs en una sola plataforma de restauración para negocios en España.',
    alternates: { canonical: '/como-te-ayudamos/restaurantes/' },
};

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
