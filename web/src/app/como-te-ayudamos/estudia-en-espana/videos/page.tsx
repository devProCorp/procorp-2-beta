'use client';

// Vista previa TEMPORAL: las 3 propuestas de video de venta para «Estudia y reside en España».
// Los videos se generan con scripts/video-europa/<propuesta>/ (voz provisional de macOS).

import { useRef, useState } from 'react';
import { Play } from 'lucide-react';

const VIDEOS = [
    { id: 'a-valentina', letra: 'A', titulo: 'Valentina construye su proyecto', desc: 'Una ingeniera de Bogotá quiere hacer un máster y quedarse. Su proyecto se levanta planta a planta, igual que el edificio de la página.' },
    { id: 'b-familia', letra: 'B', titulo: 'La familia Restrepo se muda a Valencia', desc: 'Padres e hijos de Medellín: el miedo a equivocarse con la familia, el plan paso a paso y la nueva vida en Valencia.' },
    { id: 'c-dos-caminos', letra: 'C', titulo: 'Dos amigos, dos caminos', desc: 'Pantalla dividida: uno improvisa, la otra planifica con PRO CORP. Los meses pasan y la diferencia se ve.' },
];

export default function VideosEuropa() {
    const [activo, setActivo] = useState(VIDEOS[0].id);
    const v = VIDEOS.find((x) => x.id === activo)!;
    const ref = useRef<HTMLVideoElement>(null);
    const [iniciado, setIniciado] = useState(false);

    const elegir = (id: string) => { setActivo(id); setIniciado(false); };
    const reproducir = () => { setIniciado(true); ref.current?.play().catch(() => {}); };

    return (
        <main className="relative flex min-h-screen flex-col bg-background-dark px-6 pb-24 pt-32 text-white md:px-10">
            <div className="mx-auto w-full max-w-6xl">
                <div className="mb-6 rounded-xl border border-yellow-400/40 bg-yellow-400/10 px-4 py-2 text-center text-sm text-yellow-200">
                    Vista previa · 3 propuestas de video para Estudia y reside en España (voz provisional de macOS)
                </div>
                <h1 className="mb-8 text-center text-4xl font-extrabold tracking-tight md:text-5xl">
                    Elige la historia <span className="text-primary-light">que más vende</span>
                </h1>

                <div className="mb-6 grid gap-3 md:grid-cols-3">
                    {VIDEOS.map((x) => (
                        <button
                            key={x.id}
                            type="button"
                            onClick={() => elegir(x.id)}
                            className={`rounded-2xl border p-4 text-left transition ${x.id === activo ? 'border-primary bg-primary/10' : 'border-surface-border hover:border-primary/50'}`}
                        >
                            <span className="mb-1 block text-xs font-bold uppercase tracking-[0.2em] text-primary-light">Propuesta {x.letra}</span>
                            <span className="block font-bold">{x.titulo}</span>
                            <span className="mt-1 block text-[13px] font-light text-gray-400">{x.desc}</span>
                        </button>
                    ))}
                </div>

                <div className="relative overflow-hidden rounded-3xl border border-surface-border bg-background-dark shadow-2xl shadow-primary/10">
                    <video
                        key={v.id}
                        ref={ref}
                        className="aspect-video w-full"
                        poster={`/videos/europa/${v.id}.webp`}
                        preload="none"
                        playsInline
                        controls={iniciado}
                        onPlay={() => setIniciado(true)}
                    >
                        <source src={`/videos/europa/${v.id}.mp4`} type="video/mp4" />
                    </video>
                    {!iniciado && (
                        <button
                            type="button"
                            onClick={reproducir}
                            aria-label={`Reproducir la propuesta ${v.letra}: ${v.titulo}`}
                            className="group absolute inset-0 flex items-center justify-center bg-black/25 transition hover:bg-black/10"
                        >
                            <span className="relative flex h-24 w-24 items-center justify-center rounded-full bg-primary shadow-xl shadow-primary/40 transition group-hover:scale-110">
                                <span className="absolute inset-0 animate-ping rounded-full bg-primary/40" />
                                <Play className="relative ml-1 h-10 w-10 fill-white text-white" />
                            </span>
                        </button>
                    )}
                </div>
                <p className="mt-4 text-center text-xs text-gray-500">Historias ilustrativas con personajes ficticios. La concesión de visados, residencias y nacionalidad depende de las autoridades competentes.</p>
            </div>
        </main>
    );
}
