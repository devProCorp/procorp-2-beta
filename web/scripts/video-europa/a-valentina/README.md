# Video A · «Valentina construye su proyecto» (PRO CORP Europa 2027)

Historia de venta de ~87 s con un personaje ficticio (Valentina, 27 años, ingeniera de Bogotá),
dibujada en SVG con el estilo del edificio animado de `/como-te-ayudamos/estudia-en-espana`
(cimiento de medios económicos, plantas Formación · Residencia · Nacionalidad, grúa).

| Archivo | Qué es |
|---|---|
| `guion.json` | Texto por escena. `texto` = subtítulo; `voz` (opcional) = lo que se lee (números en palabras, «T, I, E») |
| `voz.py` | Genera la voz con macOS (`say -v Paulina`, es_MX) y recalcula los tiempos → `out/voz.wav`, `timeline.json/js` |
| `escena.html` | La animación. `render(t)` dibuja el segundo `t`. Ábrelo en Chrome para verla en vivo |
| `render.mjs` | Captura los fotogramas con Chrome headless y monta el MP4 con ffmpeg |

## Regenerar

Requiere macOS, Google Chrome, ffmpeg y Node 22+.

```bash
python3 voz.py --rate 200 --tempo 1.1      # voz provisional de Mac (Paulina) + tiempos
node render.mjs --preview 5,20,40,60       # fotogramas sueltos en out/preview
RESUME=1 caffeinate -i node render.mjs     # MP4 completo → out/a-valentina.mp4
```

Para otra voz (p. ej. Chatterbox): genera `s1.wav … s10.wav` y usa `python3 voz.py --audios DIR`.
Copia el MP4 y el póster a `public/videos/europa/`.
