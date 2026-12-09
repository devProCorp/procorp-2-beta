import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Propuesta de Lina Díaz (Estrategia 2027). Título y descripción literales de su entrega.
export const metadata: Metadata = {
    title: 'Compra y descarga de automatizaciones',
    description: 'Explora automatizaciones listas para usar, desde soluciones simples hasta flujos avanzados para equipos y operaciones complejas. Revisa qué hace cada una, qué necesitas para instalarla y cómo puede adaptarse a tu empresa.',
    alternates: { canonical: '/automatizaciones/' },
};

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
