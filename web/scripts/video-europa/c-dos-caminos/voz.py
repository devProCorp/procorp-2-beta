"""Monta la pista de voz y los tiempos de cada escena del video C («Dos amigos, dos caminos»).
Uso:
  python3 voz.py --say [--rate 180] [--salida out]
      Voz provisional de macOS (`say`, Paulina es_MX).
  python3 voz.py --audios DIR [--tempo 1.0] [--salida out]
      Usa audios ya generados (DIR/s1.wav … s11.wav), p. ej. con una voz neuronal.
Cada escena de guion.json tiene `texto` (subtítulos) y, opcional, `voz` (lo que se lee en voz alta,
p. ej. números en palabras). Escribe out/voz.wav, timeline.json y timeline.js."""
import argparse, json, subprocess, os
DIR = os.path.dirname(os.path.abspath(__file__))
ap = argparse.ArgumentParser()
ap.add_argument('--audios'); ap.add_argument('--say', action='store_true')
ap.add_argument('--rate', type=int, default=180)
ap.add_argument('--tempo', type=float, default=1.0); ap.add_argument('--salida', default=os.path.join(DIR, 'out'))
args = ap.parse_args()
OUT = args.salida
A = os.path.join(OUT, 'audio'); os.makedirs(A, exist_ok=True)
g = json.load(open(os.path.join(DIR, 'guion.json')))
# silencio (antes, después) de la voz en cada escena
PAD = {'s1': (1.4, .8), 's2': (.5, 1.3), 's6': (.4, 1.8), 's9': (.5, 1.2), 's10': (.5, 1.0), 's11': (.7, 3.0)}
dur = lambda f: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
t = 0; tl = []; inputs = []; filt = []
for i, s in enumerate(g):
    f = os.path.join(A, s['id'] + '.wav')
    if args.say:
        subprocess.run(['say', '-v', 'Paulina', '-r', str(args.rate), '-o', f, '--data-format=LEI16@24000', s.get('voz', s['texto'])], check=True)
    else:
        src = os.path.join(args.audios, s['id'] + '.wav')
        fil = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
        if args.tempo != 1.0: fil += f',atempo={args.tempo}'
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', src, '-af', fil, f], check=True)
    d = dur(f); pi, po = PAD.get(s['id'], (0.35, 0.7))
    tl.append({'id': s['id'], 'start': round(t, 3), 'voz': round(t + pi, 3), 'vozFin': round(t + pi + d, 3), 'end': round(t + pi + d + po, 3), 'texto': s['texto']})
    inputs += ['-i', f]; ms = int((t + pi) * 1000)
    filt.append(f'[{i}:a]aresample=48000,adelay={ms}|{ms}[a{i}]')
    t += pi + d + po
data = {'total': round(t, 3), 'escenas': tl}
json.dump(data, open(os.path.join(DIR, 'timeline.json'), 'w'), ensure_ascii=False, indent=1)
open(os.path.join(DIR, 'timeline.js'), 'w').write('window.TL=' + json.dumps(data, ensure_ascii=False) + ';\n')
mix = ''.join(f'[a{i}]' for i in range(len(g))) + f'amix=inputs={len(g)}:normalize=0,apad=whole_dur={t},loudnorm=I=-16:TP=-1.5:LRA=11[out]'
subprocess.run(['ffmpeg', '-y', '-v', 'error', *inputs, '-filter_complex', ';'.join(filt) + ';' + mix, '-map', '[out]', '-ac', '2', '-c:a', 'pcm_s16le', os.path.join(OUT, 'voz.wav')], check=True)
print('duración total', round(t, 2), 's')
for e in tl: print(e['id'], e['start'], e['end'])
