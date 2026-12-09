'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    jotformEmbedHandler?: (selector: string, base: string) => void;
  }
}

const HANDLER = 'https://cdn.jotfor.ms/s/umd/latest/for-form-embed-handler.js';

/**
 * Formulario de JotForm con el código de incrustación por iframe que da JotForm
 * (el `jsform` de WordPress usa document.write y no funciona tras la carga).
 * El handler ajusta la altura del iframe al formulario. Los envíos siguen yendo
 * a la misma cuenta de JotForm que en WordPress.
 */
export default function FormularioJotform({ id, titulo }: { id: string; titulo: string }) {
  const domId = `JotFormIFrame-${id}`;

  useEffect(() => {
    const activar = () => window.jotformEmbedHandler?.(`iframe[id='${domId}']`, 'https://form.jotform.com/');
    if (window.jotformEmbedHandler) return activar();
    let script = document.querySelector<HTMLScriptElement>(`script[src="${HANDLER}"]`);
    if (!script) {
      script = document.createElement('script');
      script.src = HANDLER;
      script.async = true;
      document.body.appendChild(script);
    }
    script.addEventListener('load', activar);
    return () => script?.removeEventListener('load', activar);
  }, [domId]);

  return (
    <iframe
      id={domId}
      title={titulo}
      src={`https://form.jotform.com/${id}`}
      allow="geolocation; microphone; camera; fullscreen; payment"
      className="w-full min-h-[720px] rounded-xl border-0 bg-white"
      loading="lazy"
    />
  );
}
