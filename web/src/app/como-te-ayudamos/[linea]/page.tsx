// Plantilla de las líneas de «¿Cómo te ayudamos?» que aún no tienen página
// propia (ver lib/como-te-ayudamos.ts). Orden según lo acordado el 2026-12-04:
// título y descripción → animación → cómo funciona → para quién. Si la línea
// trae su propia página autónoma (paginaCompleta), se incrusta tal cual.

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Kicker, Resaltado } from '@/components/europa/Comunes';
import Incrustado from '@/components/ayudamos/Incrustado';
import { LINEAS_PLANTILLA, lineaPorSlug } from '@/lib/como-te-ayudamos';

type Params = { linea: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
    return LINEAS_PLANTILLA.map((l) => ({ linea: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
    const l = lineaPorSlug((await params).linea);
    if (!l) return {};
    return {
        title: l.title,
        ...(l.desc && { description: l.desc }),
        alternates: { canonical: `/como-te-ayudamos/${l.slug}/` },
    };
}

function BotonContacto({ texto }: { texto: string }) {
    return (
        <Link
            href="/contact"
            className="inline-flex h-12 w-fit items-center gap-2 rounded-lg border border-primary-light/30 bg-primary px-6 text-[12px] font-bold uppercase tracking-[0.2em] text-white transition-all hover:bg-primary-light glow-primary glow-primary-hover"
        >
            {texto}
            <span className="material-symbols-outlined text-[18px]">arrow_right_alt</span>
        </Link>
    );
}

export default async function LineaPage({ params }: { params: Promise<Params> }) {
    const l = lineaPorSlug((await params).linea);
    if (!l) notFound();

    // Pieza autónoma (p. ej. la auditoría agéntica de Lina): trae su propio
    // título, prueba y agenda; aquí solo se le pone la cabecera del sitio.
    // Si su responsable entregó además un video, va debajo.
    if (l.paginaCompleta) {
        return (
            <main className="relative flex min-h-screen flex-col bg-background-dark text-white">
                <Incrustado src={l.paginaCompleta} titulo={l.title} alturaInicial={1400} />
                {l.video && (
                    <section className="border-t border-surface-border px-6 py-16 md:px-10">
                        <video
                            className="mx-auto block aspect-video w-full max-w-6xl rounded-3xl border border-surface-border bg-black shadow-2xl shadow-primary/10"
                            src={l.video.src}
                            poster={l.video.poster}
                            aria-label={`Video: ${l.title}`}
                            controls
                            playsInline
                            preload="metadata"
                        />
                    </section>
                )}
            </main>
        );
    }
    if (!l.detalle) notFound();
    const d = l.detalle;

    return (
        <main className="relative flex min-h-screen flex-col bg-background-dark text-white">
            <section className="relative overflow-hidden px-6 py-16 md:px-10 lg:py-24">
                <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-6">
                    {l.kicker && <Kicker>{l.kicker}</Kicker>}
                    <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
                        <Resaltado>{l.title}</Resaltado>
                    </h1>
                    {l.pregunta && <p className="max-w-3xl text-2xl font-semibold text-white md:text-3xl">{l.pregunta}</p>}
                    <p className="max-w-3xl border-l-4 border-primary pl-6 text-lg font-light leading-relaxed text-gray-300">{l.desc}</p>
                    <BotonContacto texto={d.cta} />
                </div>
            </section>

            {l.animacion && (
                <section className="border-t border-surface-border px-6 py-20 md:px-10">
                    <div className="mx-auto max-w-6xl">
                        <Incrustado src={l.animacion.src} titulo={`Animación: ${l.title}`} tipo={l.animacion.tipo} alturaInicial={640} />
                    </div>
                </section>
            )}

            <section className="border-t border-surface-border px-6 py-20 md:px-10">
                <div className="mx-auto max-w-7xl">
                    <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">Cómo <Resaltado>funciona</Resaltado></h2>
                    <ol className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                        {d.pasos.map((p, i) => (
                            <li key={p.titulo} className="glass-panel rounded-2xl border border-surface-border/60 p-8">
                                <span className="text-sm font-bold text-primary-light">{String(i + 1).padStart(2, '0')}</span>
                                <h3 className="mt-3 text-xl font-bold">{p.titulo}</h3>
                                <p className="mt-2 text-[15px] font-light leading-relaxed text-gray-400">{p.texto}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {d.bloques && (
                <section className="border-t border-surface-border px-6 py-20 md:px-10">
                    <div className="mx-auto max-w-7xl">
                        <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">{d.bloques.titulo}</h2>
                        <div className="mt-12 grid gap-6 md:grid-cols-3">
                            {d.bloques.items.map((b) => (
                                <div key={b.titulo} className="rounded-2xl border border-surface-border bg-surface-dark/40 p-8">
                                    <h3 className="text-xl font-bold text-primary-light">{b.titulo}</h3>
                                    <p className="mt-2 text-[15px] font-light leading-relaxed text-gray-300">{b.texto}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <section className="border-t border-surface-border px-6 py-20 md:px-10">
                <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
                    <div>
                        <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">Para <Resaltado>quién</Resaltado></h2>
                        <ul className="mt-8 space-y-4">
                            {d.paraQuien.map((p) => (
                                <li key={p} className="flex gap-3 text-[16px] font-light leading-relaxed text-gray-300">
                                    <span className="material-symbols-outlined shrink-0 text-primary-light">check_circle</span>
                                    {p}
                                </li>
                            ))}
                        </ul>
                    </div>
                    {d.notas && (
                        <div className="flex flex-col gap-6">
                            {d.notas.map((n) => (
                                <div key={n.titulo} className="rounded-[2rem] border border-primary/30 bg-primary/10 p-10">
                                    <h3 className="text-2xl font-bold">{n.titulo}</h3>
                                    <p className="mt-4 text-[16px] font-light leading-relaxed text-gray-300">{n.texto}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <section className="px-6 py-20 md:px-10">
                <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 rounded-[2rem] border border-surface-border bg-surface-dark/40 p-10 md:flex-row md:items-center md:justify-between">
                    <p className="text-2xl font-bold">Habla con un ingeniero de negocios de PRO CORP.</p>
                    <BotonContacto texto={d.cta} />
                </div>
            </section>
        </main>
    );
}
