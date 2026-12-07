'use client';

// Video «La historia de Javier»: historia de venta con personajes ficticios,
// animada con el mismo estilo isométrico del local. Se genera con
// scripts/video-restauracion (escena.html + voz de macOS + ffmpeg).
// Los subtítulos van incrustados en el video.

import { useRef, useState } from 'react';
import { Play } from 'lucide-react';

const VIDEO = '/videos/restauracion/historia-javier.mp4';
const POSTER = '/videos/restauracion/historia-javier.webp';

export default function VideoHistoria() {
    const ref = useRef<HTMLVideoElement>(null);
    const [iniciado, setIniciado] = useState(false);

    const reproducir = () => {
        setIniciado(true);
        ref.current?.play().catch(() => {});
    };

    return (
        <section className="border-t border-surface-border px-6 py-24 md:px-10">
            <div className="mx-auto max-w-6xl">
                <div className="mb-10 text-center">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-primary-light">Historia en 85 segundos</p>
                    <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">
                        Javier dejó de apagar fuegos. <span className="text-primary-light">Así lo hizo.</span>
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-[15px] font-light text-gray-400">
                        Tablets que no paran de sonar, una caja que no habla con la cocina y comisiones en cada pedido. Mira cómo cambia el día a día de un restaurante con la plataforma de restauración.
                    </p>
                </div>

                <div className="relative overflow-hidden rounded-3xl border border-surface-border bg-background-dark shadow-2xl shadow-primary/10">
                    <video
                        ref={ref}
                        className="aspect-video w-full"
                        poster={POSTER}
                        preload="none"
                        playsInline
                        controls={iniciado}
                        onPlay={() => setIniciado(true)}
                    >
                        <source src={VIDEO} type="video/mp4" />
                    </video>
                    {!iniciado && (
                        <button
                            type="button"
                            onClick={reproducir}
                            aria-label="Reproducir el video «La historia de Javier»"
                            className="group absolute inset-0 flex items-center justify-center bg-black/25 transition hover:bg-black/10"
                        >
                            <span className="relative flex h-24 w-24 items-center justify-center rounded-full bg-primary shadow-xl shadow-primary/40 transition group-hover:scale-110">
                                <span className="absolute inset-0 animate-ping rounded-full bg-primary/40" />
                                <Play className="relative ml-1 h-10 w-10 fill-white text-white" />
                            </span>
                        </button>
                    )}
                </div>
                <p className="mt-4 text-center text-xs text-gray-500">Historia ilustrativa con personajes ficticios. Resultados según cada negocio.</p>
            </div>
        </section>
    );
}
