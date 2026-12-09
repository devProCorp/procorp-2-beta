'use client';

// Estudia y reside en España (línea PRO CORP Europa 2027).
// Elegida la propuesta B «Elige tu paquete»: el visitante elige su objetivo, se le
// recomienda un paquete, el edificio animado se construye con él y se muestra la
// comparativa frente a la estancia por estudios.

import { useState } from 'react';
import ConstructorProyecto, { type Nivel } from '@/components/europa/animaciones/ConstructorProyecto';
import VideoHistoria from '@/components/video/VideoHistoria';
import { AvisoLegal, BotonesCta, CierreCta, Faq, Kicker, Resaltado } from '@/components/europa/Comunes';
import { comparativa, hero, paquetes, serviciosCorto, serviciosMedio, WHATSAPP_EUROPA } from '@/lib/europa-2027';

const PERFIL_A_PAQUETE: Record<string, { label: string; icon: string; paquete: string }> = {
    estudiante: { label: 'Quiero estudiar', icon: 'school', paquete: 'estudia' },
    reside: { label: 'Quiero estudiar y residir', icon: 'home_work', paquete: 'reside' },
    familia: { label: 'Nos mudamos en familia', icon: 'family_restroom', paquete: 'integral' },
    nacionalidad: { label: 'Pienso en la nacionalidad', icon: 'flag', paquete: 'integral' },
};

export default function EstudiaEnEspana() {
    const [perfil, setPerfil] = useState<string>('reside');
    const recomendado = PERFIL_A_PAQUETE[perfil].paquete;
    // El edificio: arranca en demo; responde al objetivo elegido y a la tarjeta señalada
    const [senalado, setSenalado] = useState<string | null>(null);
    const aNivel = (id: string) => (paquetes.findIndex((p) => p.id === id) + 1) as Nivel;

    return (
        <main className="relative flex min-h-screen flex-col bg-background-dark text-white">
            {/* Hero dividido */}
            <section className="relative overflow-hidden px-6 py-16 md:px-10 lg:py-24">
                <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
                    <div className="flex flex-col gap-6">
                        <Kicker>{hero.kicker}</Kicker>
                        <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
                            Estudia en España con <Resaltado>residencia legal</Resaltado>
                        </h1>
                        <p className="max-w-2xl border-l-4 border-primary pl-6 text-lg font-light leading-relaxed text-gray-300">{hero.desc}</p>
                        <BotonesCta />
                    </div>
                    <div className="glass-panel relative rounded-[2rem] border border-surface-border/60 p-8">
                        <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-primary/15 blur-[80px]" />
                        <p className="mb-6 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400">¿Cuál es tu objetivo?</p>
                        <div className="grid grid-cols-2 gap-3">
                            {Object.entries(PERFIL_A_PAQUETE).map(([id, p]) => (
                                <button
                                    key={id}
                                    type="button"
                                    onClick={() => {
                                        setPerfil(id);
                                        document.getElementById('paquetes')?.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                    className={`flex flex-col items-start gap-3 rounded-xl border p-4 text-left text-[14px] font-semibold transition-all ${perfil === id
                                        ? 'border-primary bg-primary/15 text-white'
                                        : 'border-surface-border bg-surface-dark/60 text-gray-300 hover:border-primary/50'}`}
                                >
                                    <span className="material-symbols-outlined text-primary-light">{p.icon}</span>
                                    {p.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Video «Dos amigos, dos caminos» (scripts/video-europa/c-dos-caminos) */}
            <VideoHistoria
                video="/videos/europa/c-dos-caminos.mp4"
                poster="/videos/europa/c-dos-caminos.webp"
                kicker="Historia en 90 segundos"
                titulo={<>Dos amigos, dos caminos. <Resaltado>Elige bien desde el principio.</Resaltado></>}
                descripcion="Camila y Andrés tenían el mismo sueño: estudiar en España y quedarse. Uno improvisó y la otra planificó. Mira por qué la vía que eliges al empezar marca la diferencia."
                nota="Historia ilustrativa con personajes ficticios. La concesión de visados, residencias y nacionalidad corresponde a las autoridades competentes."
                etiqueta="Dos amigos, dos caminos"
            />

            {/* Paquetes */}
            <section id="paquetes" className="scroll-mt-24 border-t border-surface-border px-6 py-24 md:px-10">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-14 text-center">
                        <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">Tres paquetes, <Resaltado>un mismo acompañamiento</Resaltado></h2>
                        <p className="mx-auto mt-4 max-w-2xl text-[15px] font-light text-gray-400">Honorarios, alcances y exclusiones quedan descritos en un contrato claro antes de empezar.</p>
                    </div>
                    <div className="mb-10">
                        <ConstructorProyecto recomendado={aNivel(recomendado)} senalado={senalado ? aNivel(senalado) : null} />
                    </div>
                    <div className="grid items-stretch gap-6 lg:grid-cols-3">
                        {paquetes.map((p) => {
                            const rec = p.id === recomendado;
                            return (
                                <div
                                    key={p.id}
                                    onMouseEnter={() => setSenalado(p.id)}
                                    onMouseLeave={() => setSenalado(null)}
                                    className={`relative flex flex-col rounded-[1.5rem] border p-8 transition-all duration-300 ${rec
                                        ? 'border-primary bg-gradient-to-b from-primary/20 to-surface-dark shadow-[0_0_40px_rgba(206,16,38,0.25)] lg:-translate-y-3'
                                        : 'border-surface-border bg-surface-dark/50'}`}
                                >
                                    {rec && (
                                        <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em]">
                                            Recomendado para ti
                                        </span>
                                    )}
                                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500">{p.n}</p>
                                    <h3 className="mt-2 text-2xl font-bold">{p.title}</h3>
                                    <p className="mt-2 text-[14px] text-gray-400">{p.tagline}</p>
                                    <ul className="mt-8 flex-grow space-y-3">
                                        {p.incluye.map((x) => (
                                            <li key={x} className="flex gap-3 text-[14px] font-light text-gray-300">
                                                <span className="material-symbols-outlined text-[18px] text-primary-light">check</span>{x}
                                            </li>
                                        ))}
                                    </ul>
                                    <a
                                        href={WHATSAPP_EUROPA}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`mt-8 inline-flex h-11 items-center justify-center rounded-lg text-[11px] font-bold uppercase tracking-[0.2em] transition-all ${rec
                                            ? 'bg-primary text-white hover:bg-primary-light'
                                            : 'border border-surface-border text-gray-300 hover:border-primary/50 hover:text-white'}`}
                                    >
                                        Consultar este paquete
                                    </a>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Comparativa */}
            <section className="border-t border-surface-border px-6 py-24 md:px-10">
                <div className="mx-auto max-w-5xl">
                    <h2 className="mb-4 text-4xl font-extrabold tracking-tight">¿Estancia por estudios o <Resaltado>residencia no lucrativa</Resaltado>?</h2>
                    <p className="mb-10 max-w-3xl text-[15px] font-light leading-relaxed text-gray-400">Muchos conocen la estancia por estudios, pero desconocen esta alternativa para quienes disponen de medios económicos suficientes y no necesitan trabajar.</p>
                    <div className="overflow-x-auto rounded-2xl border border-surface-border">
                        <table className="w-full min-w-[560px] text-left text-[14px]">
                            <thead className="bg-surface-dark text-[11px] uppercase tracking-[0.15em] text-gray-400">
                                <tr>
                                    <th className="px-6 py-4 font-bold" />
                                    <th className="px-6 py-4 font-bold">Estancia por estudios</th>
                                    <th className="bg-primary/15 px-6 py-4 font-bold text-white">Residencia no lucrativa</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-surface-border">
                                {comparativa.map((c) => (
                                    <tr key={c.aspecto}>
                                        <td className="px-6 py-4 font-semibold text-white">{c.aspecto}</td>
                                        <td className="px-6 py-4 font-light text-gray-400">{c.estudios}</td>
                                        <td className="bg-primary/5 px-6 py-4 text-gray-200">{c.nolucrativa}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Servicios sueltos */}
            <section className="border-t border-surface-border px-6 py-24 md:px-10">
                <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[2fr_1fr]">
                    <div>
                        <h2 className="mb-10 text-3xl font-extrabold tracking-tight">Servicios de <Resaltado>corto plazo</Resaltado></h2>
                        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            {serviciosCorto.map((s) => (
                                <div key={s.title} className="glass-panel glass-panel-hover rounded-xl border border-surface-border/50 p-5">
                                    <span className="material-symbols-outlined text-primary-light">{s.icon}</span>
                                    <h3 className="mt-3 font-bold">{s.title}</h3>
                                    <p className="mt-1 text-[13px] font-light text-gray-400">{s.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="rounded-2xl border border-surface-border bg-surface-dark/50 p-8">
                        <h2 className="mb-6 text-2xl font-extrabold tracking-tight">Mediano plazo</h2>
                        <ul className="space-y-4">
                            {serviciosMedio.map((s) => (
                                <li key={s} className="flex gap-3 text-[14px] font-light text-gray-300">
                                    <span className="material-symbols-outlined text-[18px] text-primary-light">event_repeat</span>{s}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="border-t border-surface-border px-6 py-24 md:px-10">
                <div className="mx-auto max-w-4xl">
                    <h2 className="mb-10 text-4xl font-extrabold tracking-tight">Preguntas <Resaltado>frecuentes</Resaltado></h2>
                    <Faq />
                </div>
            </section>

            <CierreCta title="¿Listo para evaluar tu perfil?" desc="Revisamos tu situación académica, económica y familiar y te decimos con claridad si esta vía es adecuada para ti." />
            <AvisoLegal />
        </main>
    );
}
