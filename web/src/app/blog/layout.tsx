import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Título de la pestaña: «Blog» en el menú → /blog/. La canónica va en
// page.tsx: aquí la heredarían los artículos en vivo (live-fallback).
export const metadata: Metadata = {
    title: 'Blog: nacionalidad, extranjería e inversión',
    description:
        'Análisis y guías de PRO CORP sobre nacionalidad española por origen sefardí, extranjería, ciudadanía europea, Portugal e inversión, con cifras oficiales y fuentes.',
};

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
