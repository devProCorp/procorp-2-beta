'use client';

// Sección con un video de historia de venta (personajes ficticios, animación SVG).
// Los videos se generan con scripts/video-*/ (escena.html + voz + ffmpeg) y llevan
// los subtítulos incrustados.

import { useRef, useState, type ReactNode } from 'react';
import { Play } from 'lucide-react';

type Props = {
    video: string;
    poster: string;
    kicker: string;
    titulo: ReactNode;
    descripcion: string;
    nota: string;
    etiqueta: string;
};

export default function VideoHistoria({ video, poster, kicker, titulo, descripcion, nota, etiqueta }: Props) {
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
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-primary-light">{kicker}</p>
                    <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">{titulo}</h2>
                    <p className="mx-auto mt-4 max-w-2xl text-[15px] font-light text-gray-400">{descripcion}</p>
                </div>

                <div className="relative overflow-hidden rounded-3xl border border-surface-border bg-background-dark shadow-2xl shadow-primary/10">
                    <video
                        ref={ref}
                        className="aspect-video w-full"
                        poster={poster}
                        preload="none"
                        playsInline
                        controls={iniciado}
                        onPlay={() => setIniciado(true)}
                    >
                        <source src={video} type="video/mp4" />
                    </video>
                    {!iniciado && (
                        <button
                            type="button"
                            onClick={reproducir}
                            aria-label={`Reproducir el video «${etiqueta}»`}
                            className="group absolute inset-0 flex items-center justify-center bg-black/25 transition hover:bg-black/10"
                        >
                            <span className="relative flex h-24 w-24 items-center justify-center rounded-full bg-primary shadow-xl shadow-primary/40 transition group-hover:scale-110">
                                <span className="absolute inset-0 animate-ping rounded-full bg-primary/40" />
                                <Play className="relative ml-1 h-10 w-10 fill-white text-white" />
                            </span>
                        </button>
                    )}
                </div>
                <p className="mt-4 text-center text-xs text-gray-500">{nota}</p>
            </div>
        </section>
    );
}
