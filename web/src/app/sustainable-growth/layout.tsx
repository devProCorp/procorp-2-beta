import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Título de la pestaña y URL canónica: «Crecimiento Sostenible - BPA» en el menú → /sustainable-growth/.
export const metadata: Metadata = {
    title: 'Crecimiento sostenible y automatización de procesos (BPA)',
    description:
        'Reingeniería de procesos y automatización (BPA): convertimos operaciones manuales y hojas de cálculo en flujos automatizados que escalan.',
    alternates: { canonical: '/sustainable-growth/' },
};

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
