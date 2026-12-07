"""Genera la narración con Chatterbox Multilingual (Resemble AI, MIT), en local.

Voz actual del video: «latina comercial»
  modelo  t3_es_mx_latam.safetensors (español de Latinoamérica)
  voz     es_mx_f1.wav (voz de ejemplo de Resemble)
  ajustes exaggeration 1.2 · cfg 0.3 · temperature 0.9 · semilla 11
  después voz.py --tempo 1.07

Preparación (una vez), ver README.md:
  CHATTERBOX_CODE  carpeta con el código del Space ResembleAI/Chatterbox-Multilingual-TTS-es-es
  CHATTERBOX_MODEL carpeta con ve.pt, conds.pt, s3gen_v3.pt, grapheme_mtl_merged_expanded_v1.json
                   y el T3 (t3_es_es.safetensors o t3_es_mx_latam.safetensors)

Uso:
  python chatterbox_voz.py <voz_ref.wav> <salida_dir> <exaggeration> <cfg> <temperature> <semilla> s1 [s2 …]
Variables opcionales: T3 (archivo del modelo), GUION (otro guion.json).
"""
import json, os, random, sys, time

DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.environ.get('CHATTERBOX_CODE', os.path.expanduser('~/.cache/procorp-tts/space')))
import numpy as np
import soundfile as sf
import torch
from chatterbox.src.chatterbox.tts import ChatterboxTTS

ref, out = sys.argv[1], sys.argv[2]
exag, cfg, temp = map(float, sys.argv[3:6])
seed = int(sys.argv[6])
ids = sys.argv[7:]
guion = {s['id']: s['texto'] for s in json.load(open(os.environ.get('GUION', os.path.join(DIR, 'guion.json'))))}
modelo = os.environ.get('CHATTERBOX_MODEL', os.path.expanduser('~/.cache/procorp-tts/es-es'))
dev = 'mps' if torch.backends.mps.is_available() else 'cpu'

t0 = time.time()
m = ChatterboxTTS.from_local(modelo, dev, t3_filename=os.environ.get('T3', 't3_es_mx_latam.safetensors'))
print('modelo', dev, round(time.time() - t0, 1), 's', flush=True)
os.makedirs(out, exist_ok=True)
for i in ids:
    torch.manual_seed(seed); random.seed(seed); np.random.seed(seed)
    t0 = time.time()
    wav = m.generate(guion[i], audio_prompt_path=ref, exaggeration=exag, cfg_weight=cfg, temperature=temp, language_id='es')
    sf.write(os.path.join(out, f'{i}.wav'), wav.squeeze(0).cpu().numpy(), m.sr)
    print(i, round(time.time() - t0, 1), 's', flush=True)
