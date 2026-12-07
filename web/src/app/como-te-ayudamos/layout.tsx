import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// «¿Cómo te ayudamos?» en el menú → /como-te-ayudamos/: líneas de servicio de
// PRO CORP (Estudia en España, Plataforma para restaurantes).
export const metadata: Metadata = {
    title: '¿Cómo te ayudamos?',
    description: 'Líneas de servicio de PRO CORP: estudia y reside en España, y la plataforma de restauración todo en uno.',
    alternates: { canonical: '/como-te-ayudamos/' },
};

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
