# Video B · «La familia Restrepo se muda a Valencia» (Europa 2027)

Historia de venta de ~92 s con personajes ficticios (Marcela, Carlos, Sofía y Tomás), dibujada en SVG
con el estilo isométrico de los videos de PRO CORP: casa en Medellín → mapa del viaje → piso en Valencia.

| Archivo | Qué es |
|---|---|
| `guion.json` | Texto de la voz, escena por escena |
| `timeline.json` / `timeline.js` | Tiempos de cada escena (salen de la duración de la voz) |
| `escena.html` | La animación. `render(t)` dibuja el segundo `t`. Ábrelo en Chrome para verla en vivo |
| `voz.py` | Genera la voz (`--say`: Paulina es_MX de macOS) o monta audios ya generados (`--audios DIR`) |
| `render.mjs` | Captura los fotogramas con Chrome headless y monta el MP4 con ffmpeg |

## Regenerar

Requiere macOS, Google Chrome, ffmpeg y Node 22+.

1. Cambia el texto en `guion.json` (si cambias frases, conserva los fragmentos que usa `wt()` en `escena.html`).
2. `python3 voz.py --say` → `out/voz.wav` y los tiempos.
3. Fotogramas sueltos: `node render.mjs --preview 5,23,49,78`
4. Video completo: `caffeinate -i node render.mjs` → `out/b-familia.mp4`
   (si se corta, repite con `RESUME=1` y continúa donde quedó).
5. Copia el MP4 y el póster a `public/videos/europa/`.

Para una voz más natural se puede usar Chatterbox como en `scripts/video-restauracion/`
(`--audios DIR` en `voz.py`).
