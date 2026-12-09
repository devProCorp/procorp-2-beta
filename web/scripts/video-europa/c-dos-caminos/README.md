# Video C · «Dos amigos, dos caminos» (Estudia y reside en España)

Historia de venta de ~90 s con personajes ficticios (Camila y Andrés, de Cali) en pantalla dividida:
Andrés improvisa con una estancia por estudios y Camila planifica con PRO CORP una residencia no lucrativa.
El reloj común de meses muestra la diferencia: 24 meses que cuentan para la nacionalidad frente a 0.

| Archivo | Qué es |
|---|---|
| `guion.json` | Texto por escena: `texto` (subtítulos) y, opcional, `voz` (lo que se lee, p. ej. números en palabras) |
| `timeline.json` / `timeline.js` | Tiempos de cada escena (salen de la duración de la voz) |
| `escena.html` | La animación SVG. `render(t)` dibuja el segundo `t`. Ábrelo en Chrome para verla en vivo |
| `voz.py` | Monta la pista de voz y recalcula los tiempos |
| `render.mjs` | Captura los fotogramas con Chrome headless y monta el MP4 con ffmpeg |

## Regenerar

Requiere macOS, Google Chrome, ffmpeg y Node 22+.

1. Cambia el texto en `guion.json`.
2. Voz. La actual es Chatterbox, latina comercial (la misma del video de restauración; instalación en
   `../../video-restauracion/README.md`). Se genera con un guion aparte con exclamaciones y «Pro Corp»
   escrito así para que se pronuncie bien (el `texto` de `guion.json` sigue siendo el de los subtítulos):
   `PYTORCH_ENABLE_MPS_FALLBACK=1 GUION=guion-tts.json python ../../video-restauracion/chatterbox_voz.py ~/.cache/procorp-tts/voces/es_mx_f1.wav out/chatterbox 1.2 0.3 0.9 11 s1 … s11`
   Repite con otra semilla las frases que salgan mal (revísalas con Whisper) y luego:
   `python3 voz.py --audios out/chatterbox --tempo 1.07`.
   Voz provisional de macOS (Paulina, es_MX): `python3 voz.py --say --rate 200`.
3. Fotogramas sueltos: `node render.mjs --preview 5,20,40`
4. Video: `caffeinate -i node render.mjs` → `out/c-dos-caminos.mp4`
   (si se corta, `RESUME=1 node render.mjs` sigue donde quedó).
5. Copia el MP4 y el póster a `public/videos/europa/`.

Logo: `logo-business-engineering.png` (PRO CORP Business Engineering, versión para fondo oscuro).

Mensajes legales: sin promesas de visado, residencia ni nacionalidad; la nacionalidad se solicita
y decide la autoridad; aviso de personajes ficticios al inicio y al final.
