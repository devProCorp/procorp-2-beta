'use client';

// Incrusta una pieza HTML autónoma de public/ayudamos/ (las entregas del
// 2026-12-04 hechas fuera de Next) sin tocar su código: el iframe pide el modo
// ?embebido y la pieza avisa su altura por postMessage para que no haya scroll
// interno. Mensajes que entiende:
//   gemelo-altura / incrustado-altura  → { altura }   ajusta la altura
//   incrustado-vista                    → la pieza cambió de vista: subir al inicio
// y envía incrustado-pedir-altura al cargar (la pieza responde con su altura).
// La animación del cockpit (tipo «gemelo») espera la orden gemelo-iniciar, que
// se envía cuando el iframe entra en pantalla.

import { useEffect, useRef, useState } from 'react';

type Props = { src: string; titulo: string; tipo?: 'gemelo' | 'pagina'; alturaInicial?: number };

export default function Incrustado({ src, titulo, tipo = 'pagina', alturaInicial = 720 }: Props) {
    const ref = useRef<HTMLIFrameElement>(null);
    const [altura, setAltura] = useState(alturaInicial);

    useEffect(() => {
        const alMensaje = (e: MessageEvent) => {
            if (e.source !== ref.current?.contentWindow || !e.data) return;
            if ((e.data.tipo === 'gemelo-altura' || e.data.tipo === 'incrustado-altura') && e.data.altura > 0) {
                setAltura(Math.ceil(e.data.altura));
            }
            if (e.data.tipo === 'incrustado-vista') {
                ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        };
        window.addEventListener('message', alMensaje);
        // La pieza avisa su altura al cargar, quizá antes de que este efecto
        // escuche: al terminar de cargar se la pedimos otra vez.
        const iframe = ref.current;
        const pedirAltura = () => iframe?.contentWindow?.postMessage({ tipo: 'incrustado-pedir-altura' }, '*');
        iframe?.addEventListener('load', pedirAltura);
        pedirAltura();
        return () => { window.removeEventListener('message', alMensaje); iframe?.removeEventListener('load', pedirAltura); };
    }, []);

    useEffect(() => {
        if (tipo !== 'gemelo' || !ref.current) return;
        const iframe = ref.current;
        const io = new IntersectionObserver((entradas) => {
            if (entradas.some((x) => x.isIntersecting)) {
                iframe.contentWindow?.postMessage({ tipo: 'gemelo-iniciar' }, '*');
                io.disconnect();
            }
        }, { threshold: 0.4 });
        // La pieza tiene que haber cargado para recibir la orden.
        const empezar = () => io.observe(iframe);
        iframe.addEventListener('load', empezar);
        return () => { iframe.removeEventListener('load', empezar); io.disconnect(); };
    }, [tipo]);

    return (
        <iframe
            ref={ref}
            src={src}
            title={titulo}
            allow="fullscreen; autoplay"
            className="block w-full scroll-mt-24 border-0"
            style={{ height: altura }}
        />
    );
}
