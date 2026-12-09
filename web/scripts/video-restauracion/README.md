# Video «La historia de Javier» (plataforma de restauración)

Historia de venta de ~80 s con personajes ficticios (Javier, dueño de Casa Javi, y Lucía, cocinera),
dibujada en SVG con el mismo estilo isométrico del local de `/como-te-ayudamos/restaurantes/`.

| Archivo | Qué es |
|---|---|
| `guion.json` | Texto de la voz, escena por escena |
| `timeline.json` / `timeline.js` | Tiempos de cada escena (salen de la duración de la voz) |
| `escena.html` | La animación. `render(t)` dibuja el segundo `t`. Ábrelo en Chrome para verla en vivo |
| `chatterbox_voz.py` | Genera la narración con Chatterbox (voz actual: latina comercial) |
| `voz.py` | Monta la pista de voz y recalcula los tiempos |
| `render.mjs` | Captura los fotogramas con Chrome headless y monta el MP4 con ffmpeg |

## Regenerar

Requiere macOS con Apple Silicon, Google Chrome, ffmpeg, Node 22+ y `uv` (`brew install uv aria2`).

### Preparar Chatterbox (una vez)

```bash
mkdir -p ~/.cache/procorp-tts/es-es ~/.cache/procorp-tts/voces && cd ~/.cache/procorp-tts
# código de inferencia (Space oficial de Resemble AI)
GIT_LFS_SKIP_SMUDGE=1 git clone https://huggingface.co/spaces/ResembleAI/Chatterbox-Multilingual-TTS-es-es space
# modelo (~3,2 GB; aria2 aguanta redes inestables)
cd es-es
B=https://huggingface.co/ResembleAI
for f in ve.pt conds.pt; do aria2c -x16 -s16 -c "$B/chatterbox/resolve/main/$f"; done
for f in s3gen_v3.pt grapheme_mtl_merged_expanded_v1.json; do aria2c -x16 -s16 -c "$B/Chatterbox-Multilingual-es-mx-latam/resolve/main/$f"; done
aria2c -x16 -s16 -c "$B/Chatterbox-Multilingual-es-mx-latam/resolve/main/t3_es_mx_latam.safetensors"
# voz de referencia
curl -o ../voces/es_mx_f1.wav https://storage.googleapis.com/chatterbox-demo-samples/mtl-v3-single-language-prompts/es-latam/es_mx_f1.wav
# entorno de Python
cd .. && uv venv --python 3.11 .venv && source .venv/bin/activate
uv pip install torch==2.8.0 torchaudio==2.8.0 numpy==1.26.0 resampy==0.4.3 librosa==0.10.0 s3tokenizer \
  transformers==4.46.3 diffusers==0.29.0 omegaconf==2.3.0 resemble-perth==1.0.1 silero-vad==5.1.2 \
  conformer==0.3.2 safetensors huggingface_hub soundfile "setuptools<70"
```

### Generar

1. Cambia el texto en `guion.json`.
2. Narración (unos 10 min en un M5):
   `source ~/.cache/procorp-tts/.venv/bin/activate && PYTORCH_ENABLE_MPS_FALLBACK=1 python chatterbox_voz.py ~/.cache/procorp-tts/voces/es_mx_f1.wav out/chatterbox 1.2 0.3 0.9 11 s1 s2 s3 s4 s5 s6 s7 s8 s9 s10`
   (si una escena sale con un fallo, repítela sola cambiando la semilla).
3. Pista de voz y tiempos: `python3 voz.py --audios out/chatterbox --tempo 1.07`
   (`python3 voz.py --say` usa la voz provisional de macOS).
4. Previsualiza fotogramas sueltos: `node render.mjs --preview 4,30,55`
5. Renderiza: `node render.mjs` → `out/historia-javier.mp4`
6. Copia el MP4 y el póster a `public/videos/restauracion/`.

Cada audio de Chatterbox lleva la marca de agua inaudible de Resemble AI (Perth).

Logo: `logo-business-engineering.png` (PRO CORP Business Engineering, versión para fondo oscuro).
La pista de voz final queda en `out/voz.wav` (no se sube a git): para volver a renderizar sin regenerar la voz, `VOZ=out/voz.wav node render.mjs`.
