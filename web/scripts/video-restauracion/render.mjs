// Renderiza escena.html fotograma a fotograma con Chrome headless (CDP) y
// monta el MP4 con la voz (voz.wav) usando ffmpeg.
//   node render.mjs --preview 3,12,20     → PNG de esos segundos en ./out/preview
//   node render.mjs                        → MP4 completo en ./out/historia-javier.mp4
// Requiere Google Chrome, ffmpeg y Node 22+. Ver README.md.
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = dirname(fileURLToPath(import.meta.url));
const OUT = process.env.OUT_DIR || join(DIR, 'out');
const FPS = +(process.env.FPS || 30);
const args = process.argv.slice(2);
const preview = args[0] === '--preview' ? args[1].split(',').map(Number) : null;
const TL = JSON.parse(readFileSync(join(DIR, 'timeline.json'), 'utf8'));

const perfil = mkdtempSync(join(tmpdir(), 'cdp-'));
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${perfil}`, '--hide-scrollbars', '--no-first-run', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 50; i++) {
    try { const l = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); const p = l.find((t) => t.type === 'page'); if (p) { ws = new WebSocket(p.webSocketDebuggerUrl); break; } } catch {}
    await dormir(200);
}
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
// Si Chrome se cuelga (p. ej. el Mac entra en reposo), salimos con código 3; con RESUME=1 se continúa donde quedó.
const cdp = (method, params = {}) => new Promise((r) => {
    const i = ++id;
    const to = setTimeout(() => { console.error(`CDP sin respuesta: ${method}`); chrome.kill(); process.exit(3); }, 30000);
    pend.set(i, (m) => { clearTimeout(to); r(m); });
    ws.send(JSON.stringify({ id: i, method, params }));
});
await cdp('Page.enable');
await cdp('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
await cdp('Page.navigate', { url: 'file://' + join(DIR, 'escena.html') + '?render' });
await dormir(2500);
// Precarga todas las variantes de fuente antes de capturar (si no, los primeros fotogramas salen sin texto)
const ev = await cdp('Runtime.evaluate', { expression: `Promise.all(['400 20px Inter','600 20px Inter','700 20px Inter','800 20px Inter','500 20px Outfit','700 20px Outfit','800 20px Outfit','900 20px Outfit'].map(f=>document.fonts.load(f))).then(()=>{for(const t of [5,12,30,45,55,62,70,77]) render(t); return document.fonts.ready}).then(()=>document.fonts.size)`, awaitPromise: true });
await dormir(1500);
console.log('fuentes cargadas:', ev.result?.result?.value);

async function frame(t, file) {
    const r = await cdp('Runtime.evaluate', { expression: `render(${t.toFixed(4)});1` });
    if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails));
    const shot = await cdp('Page.captureScreenshot', { format: file.endsWith('.png') ? 'png' : 'jpeg', quality: 94 });
    writeFileSync(file, Buffer.from(shot.result.data, 'base64'));
}

if (preview) {
    const d = join(OUT, 'preview'); mkdirSync(d, { recursive: true });
    for (const t of preview) await frame(t, join(d, `t${String(t).replace('.', '_')}.png`));
    console.log('preview en', d);
} else {
    const frames = join(OUT, 'frames');
    if (existsSync(frames) && !process.env.RESUME) rmSync(frames, { recursive: true });
    mkdirSync(frames, { recursive: true });
    const n = Math.ceil(TL.total * FPS);
    const t0 = Date.now();
    for (let i = 0; i < n; i++) {
        const f = join(frames, `f${String(i).padStart(5, '0')}.jpg`);
        if (process.env.RESUME && existsSync(f)) continue;
        await frame(i / FPS, f);
        if (i % 150 === 0) console.log(`${i}/${n} · ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    }
    const voz = process.env.VOZ || join(DIR, 'out', 'voz.wav');
    const mp4 = join(OUT, 'historia-javier.mp4');
    const r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-framerate', String(FPS), '-i', join(frames, 'f%05d.jpg'), '-i', voz, '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-tune', 'animation', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', mp4], { stdio: 'inherit' });
    if (r.status) throw new Error('ffmpeg falló');
    console.log('listo', resolve(mp4));
}
ws.close(); chrome.kill();
