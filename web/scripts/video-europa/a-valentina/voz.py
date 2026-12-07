"""Monta la pista de voz y los tiempos de cada escena del video A (Valentina).
Uso:
  python3 voz.py              → voz de macOS (`say -v Paulina`, es_MX)
  python3 voz.py --audios DIR [--tempo 1.0]   → audios ya generados (DIR/s1.wav … s10.wav)
Cada escena del guion puede tener "voz" (lo que se lee, p. ej. números en palabras)
distinto de "texto" (lo que se ve en el subtítulo).
Escribe out/voz.wav, timeline.json y timeline.js."""
import argparse, json, subprocess, os
DIR = os.path.dirname(os.path.abspath(__file__))
ap = argparse.ArgumentParser()
ap.add_argument('--audios'); ap.add_argument('--tempo', type=float, default=1.0)
ap.add_argument('--voz', default='Paulina'); ap.add_argument('--rate', default='180')
ap.add_argument('--salida', default=os.path.join(DIR, 'out'))
args = ap.parse_args()
OUT = args.salida
A = os.path.join(OUT, 'audio'); os.makedirs(A, exist_ok=True)
g = json.load(open(os.path.join(DIR, 'guion.json')))
# silencio (antes, después) de la voz en cada escena
PAD = {'s1': (1.4, 1.0), 's4': (0.4, 1.3), 's5': (0.7, 1.6), 's6': (0.5, 1.4), 's7': (0.4, 1.5), 's8': (0.4, 2.0), 's9': (0.5, 1.6), 's10': (0.6, 3.2)}
dur = lambda f: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
t = 0; tl = []; inputs = []; filt = []
for i, s in enumerate(g):
    f = os.path.join(A, s['id'] + '.wav')
    fil = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
    if args.tempo != 1.0: fil += f',atempo={args.tempo}'
    if args.audios:
        src = os.path.join(args.audios, s['id'] + '.wav')
    else:
        src = os.path.join(A, s['id'] + '.aiff')
        subprocess.run(['say', '-v', args.voz, '-r', args.rate, '-o', src, s.get('voz', s['texto'])], check=True)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', src, '-af', fil, '-ar', '48000', f], check=True)
    d = dur(f); pi, po = PAD.get(s['id'], (0.4, 0.9))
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
