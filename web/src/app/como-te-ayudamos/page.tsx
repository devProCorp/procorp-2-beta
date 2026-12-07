// Portada de «¿Cómo te ayudamos?»: las dos líneas de servicio.

import Link from 'next/link';
import { Kicker, Resaltado } from '@/components/europa/Comunes';

const LINEAS = [
    {
        href: '/como-te-ayudamos/estudia-en-espana', icon: 'school', kicker: 'PRO CORP Europa 2027',
        title: 'Estudia y reside en España',
        desc: 'Formación académica, residencia no lucrativa y planificación de la nacionalidad española para estudiantes, profesionales y familias latinoamericanas.',
        tags: ['Residencia no lucrativa', 'Universidades', 'Nacionalidad en 2 años*'],
    },
    {
        href: '/como-te-ayudamos/restaurantes', icon: 'restaurant', kicker: 'PRO CORP Restauración',
        title: 'Plataforma de restauración todo en uno',
        desc: 'Kiosco, TPV, cocina en tiempo real, web y app con tu marca, delivery, fidelización y KPIs. Sin desarrollos a medida y sin el 30 % de comisión por pedido.',
        tags: ['Kiosco y TPV', 'App iOS y Android', 'KPIs'],
    },
];

export default function ComoTeAyudamos() {
    return (
        <main className="relative flex min-h-screen flex-col bg-background-dark px-6 py-20 text-white md:px-10">
            <div className="mx-auto w-full max-w-7xl">
                <Kicker>Líneas de servicio</Kicker>
                <h1 className="mt-6 text-5xl font-extrabold tracking-tight md:text-6xl">¿Cómo te <Resaltado>ayudamos</Resaltado>?</h1>
                <p className="mt-4 max-w-3xl text-lg font-light text-gray-300">Elige la línea que te interesa.</p>
                <div className="mt-14 grid gap-6 lg:grid-cols-2">
                    {LINEAS.map((l) => (
                        <Link key={l.href} href={l.href} className="group glass-panel glass-panel-hover relative flex flex-col overflow-hidden rounded-[2rem] border border-surface-border/50 p-10">
                            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/15 blur-[60px] transition-colors group-hover:bg-primary/30" />
                            <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary-light">
                                <span className="material-symbols-outlined text-[34px]">{l.icon}</span>
                            </span>
                            <p className="relative mt-8 text-[11px] font-bold uppercase tracking-[0.2em] text-primary-light">{l.kicker}</p>
                            <h2 className="relative mt-2 text-3xl font-extrabold group-hover:text-primary-light">{l.title}</h2>
                            <p className="relative mt-3 flex-grow text-[15px] font-light leading-relaxed text-gray-400">{l.desc}</p>
                            <div className="relative mt-6 flex flex-wrap gap-2">
                                {l.tags.map((t) => <span key={t} className="rounded-full border border-surface-border px-3 py-1 text-[12px] text-gray-300">{t}</span>)}
                            </div>
                            <span className="relative mt-8 inline-flex items-center border-t border-surface-border/50 pt-5 text-[11px] font-bold uppercase tracking-widest text-gray-300">
                                Ver más <span className="material-symbols-outlined ml-2 text-[16px] text-primary-light transition-transform group-hover:translate-x-1">arrow_right_alt</span>
                            </span>
                        </Link>
                    ))}
                </div>
                <p className="mt-6 text-[12px] text-gray-500">* Para ciudadanos colombianos e iberoamericanos, como regla general y sujeto a los demás requisitos legales.</p>
            </div>
        </main>
    );
}
