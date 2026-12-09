import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Línea PRO CORP Europa 2027: residencia no lucrativa + estudios + nacionalidad.
export const metadata: Metadata = {
    title: 'Estudia y reside en España',
    description: 'Estudia en España, reside legalmente con una residencia no lucrativa y planifica tu camino hacia la nacionalidad española con PRO CORP.',
    alternates: { canonical: '/como-te-ayudamos/estudia-en-espana/' },
};

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
