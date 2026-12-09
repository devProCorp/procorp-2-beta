'use client';

// ANIMACIÓN B — «Construye tu proyecto»: obra en vivo.
// Al entrar en pantalla arranca una DEMO que se narra sola (como el ciclo del
// TrailerSchematic de vtgroup, con pausa y pestañas):
//   1. Paquete 1 → la grúa baja la planta Formación.
//   2. Paquete 2 → baja la planta Residencia.
//   3. Familia   → el cimiento (medios económicos) crece: 400 % + 100 % por
//                  familiar, y aparecen las personas que viajan.
//   4. Paquete 3 → baja la planta Nacionalidad y se iza la bandera.
// Cada planta aterriza con polvo y una pequeña sacudida, enciende sus ventanas
// y marca sus servicios en el panel. En cuanto la persona toca algo (pestañas,
// control de familiares, una planta, una tarjeta o su objetivo arriba) la demo
// se detiene y el edificio responde a lo que hace.
// SVG hecho a mano + framer-motion. Con «reducir movimiento» no hay demo.

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useMotionValueEvent, useReducedMotion, useSpring } from 'framer-motion';
import { Pause, Play } from 'lucide-react';

export type Nivel = 1 | 2 | 3;

const PLANTAS = [
    { id: 'formacion', nombre: 'Formación', icon: 'school', incluye: ['Orientación académica', 'Institución y programa', 'Admisión y matrícula', 'Documentación académica'] },
    { id: 'residencia', nombre: 'Residencia', icon: 'verified_user', incluye: ['Viabilidad de la no lucrativa', 'Expediente y visado', 'Llegada, TIE y empadronamiento'] },
    { id: 'nacionalidad', nombre: 'Nacionalidad', icon: 'flag', incluye: ['Ausencias y renovaciones', 'Plazo de 2 años (colombianos)', 'Preparación de la solicitud'] },
];

const PAQUETES = ['Estudia en España', 'Estudia y reside', 'Proyecto integral'];

const DEMO: { nivel: Nivel; fam: number; titulo: string; texto: string }[] = [
    { nivel: 1, fam: 0, titulo: 'Paquete 1 · Estudia en España', texto: 'Empezamos por la base académica: programa, institución y admisión.' },
    { nivel: 2, fam: 0, titulo: 'Paquete 2 · Estudia y reside', texto: 'Sumamos la residencia no lucrativa: expediente, visado, llegada y TIE.' },
    { nivel: 2, fam: 2, titulo: '¿Viajas con familia?', texto: 'El cimiento crece: 400 % del IPREM para ti + 100 % por cada familiar a cargo.' },
    { nivel: 3, fam: 2, titulo: 'Paquete 3 · Proyecto integral', texto: 'Coronamos con la planificación de la nacionalidad: 2 años de residencia legal y continuada.' },
];
const ESCENA_MS = 4200;

const CX = 260;
const SUELO = 440;
const ALTO = 62;
const CAIDA = 240;

function prisma(cy: number, b: number, h: number) {
    const a = b / 2;
    const pts = (arr: number[][]) => arr.map((p) => p.join(',')).join(' ');
    return {
        top: pts([[CX, cy - a], [CX + b, cy], [CX, cy + a], [CX - b, cy]]),
        left: pts([[CX - b, cy], [CX, cy + a], [CX, cy + a + h], [CX - b, cy + h]]),
        right: pts([[CX, cy + a], [CX + b, cy], [CX + b, cy + h], [CX, cy + a + h]]),
    };
}

// Figura de persona (titular o familiar)
function Persona({ x, y, color, delay }: { x: number; y: number; color: string; delay: number }) {
    return (
        <motion.g initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 14, delay }}>
            <circle cx={x} cy={y - 26} r="7" fill={color} />
            <path d={`M${x - 9},${y} v-10 a9,9 0 0 1 18,0 v10 z`} fill={color} />
        </motion.g>
    );
}

export default function ConstructorProyecto({ recomendado, senalado }: { recomendado: Nivel; senalado: Nivel | null }) {
    const reduced = useReducedMotion();
    const raiz = useRef<HTMLDivElement>(null);
    const visible = useInView(raiz, { amount: 0.4 });

    const [escena, setEscena] = useState(0);
    const [demo, setDemo] = useState(true);
    const [manual, setManual] = useState<{ nivel: Nivel; fam: number }>({ nivel: recomendado, fam: 0 });
    const [foco, setFoco] = useState<number | null>(null);
    const [prog, setProg] = useState(0); // avance de la escena actual 0→1

    // Si cambia el objetivo elegido arriba, la página manda: fin de la demo
    const [prevRec, setPrevRec] = useState(recomendado);
    if (prevRec !== recomendado) {
        setPrevRec(recomendado);
        setManual((m) => ({ ...m, nivel: recomendado }));
        setDemo(false);
    }

    const corriendo = demo && visible && !reduced && senalado === null;

    // Reloj de la demo (requestAnimationFrame → callbacks, no setState en el cuerpo del efecto)
    const t0 = useRef<number | null>(null);
    useEffect(() => {
        if (!corriendo) return;
        let id = 0;
        t0.current = null;
        const tick = (now: number) => {
            if (t0.current === null) t0.current = now;
            const v = (now - t0.current) / ESCENA_MS;
            if (v >= 1) {
                t0.current = now;
                setProg(0);
                setEscena((e) => (e + 1) % DEMO.length);
            } else setProg(v);
            id = requestAnimationFrame(tick);
        };
        id = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(id);
    }, [corriendo]);

    const base = demo && !reduced ? DEMO[escena] : manual;
    const nivel: Nivel = senalado ?? base.nivel;
    const fam = base.fam;
    const iprem = 400 + fam * 100;

    // Número del IPREM que "cuenta" hasta su valor
    const muelleIprem = useSpring(400, { stiffness: 90, damping: 18 });
    const [ipremVisto, setIpremVisto] = useState(400);
    useMotionValueEvent(muelleIprem, 'change', (v) => setIpremVisto(Math.round(v)));
    useEffect(() => { muelleIprem.set(iprem); }, [iprem, muelleIprem]);

    const tomarControl = (cambio: Partial<{ nivel: Nivel; fam: number }>) => {
        setManual({ nivel: base.nivel, fam: base.fam, ...cambio });
        setDemo(false);
    };

    const hCim = 18 + fam * 10;
    const cimTop = SUELO - hCim;
    const cim = prisma(cimTop, 175, hCim);
    const dur = reduced ? 0 : 1.5;

    const servicios = PLANTAS.slice(0, nivel).flatMap((p, i) => p.incluye.map((s) => ({ s, i })));

    return (
        <div ref={raiz} className="grid items-center gap-8 lg:grid-cols-[1.35fr_1fr]">
            {/* ======= OBRA ======= */}
            <div className="relative">
                <svg viewBox="0 0 680 560" className="mx-auto block h-auto max-h-[460px] w-full select-none" role="group"
                    aria-label={`Tu proyecto: ${nivel} de 3 plantas sobre un cimiento de ${iprem} % del IPREM`}>
                    <style>{`
                        .cp-sube{animation:cp-sube 2.4s linear infinite}
                        @keyframes cp-sube{0%{transform:translateY(0);opacity:0}15%{opacity:1}80%{opacity:1}100%{transform:translateY(calc(var(--d) * -1px));opacity:0}}
                        .cp-flow{stroke-dasharray:4 8;animation:cp-dash 1s linear infinite}
                        @keyframes cp-dash{to{stroke-dashoffset:-12}}
                        .cp-luz{animation:cp-luz 3s ease-in-out infinite}
                        @keyframes cp-luz{0%,100%{opacity:.55}50%{opacity:.95}}
                        .cp-faro{animation:cp-faro 1.2s steps(2) infinite}
                        @keyframes cp-faro{50%{opacity:.2}}
                        @media (prefers-reduced-motion: reduce){.cp-sube,.cp-flow,.cp-luz,.cp-faro{animation:none}}
                    `}</style>
                    <defs>
                        <radialGradient id="cp-halo"><stop offset="0" stopColor="#CE1026" stopOpacity=".35" /><stop offset="1" stopColor="#CE1026" stopOpacity="0" /></radialGradient>
                        <pattern id="cp-grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#1e293b" /></pattern>
                    </defs>
                    <rect width="680" height="560" fill="url(#cp-grid)" />
                    <motion.ellipse cx={CX} cy={SUELO + 40} rx="270" ry="72" fill="url(#cp-halo)"
                        animate={{ opacity: [0.6, 1, 0.6] }} transition={{ duration: 3, repeat: Infinity }} />

                    {/* ---- Grúa ---- */}
                    <g stroke="#475569" strokeWidth="2" fill="none">
                        <line x1="640" y1={SUELO + 60} x2="640" y2="34" />
                        {Array.from({ length: 14 }).map((_, k) => (
                            <line key={k} x1="634" y1={SUELO + 60 - k * 30} x2="646" y2={SUELO + 60 - k * 30 - 30} strokeWidth="1" />
                        ))}
                        <line x1="140" y1="34" x2="672" y2="34" />
                        <line x1="140" y1="44" x2="640" y2="44" strokeWidth="1" />
                        <line x1="640" y1="10" x2="140" y2="34" strokeWidth="1" />
                        <line x1="640" y1="10" x2="672" y2="34" strokeWidth="1" />
                        <rect x="652" y="36" width="22" height="16" fill="#1e293b" />
                    </g>
                    <circle cx="640" cy="8" r="3.5" fill="#E04555" className="cp-faro" />
                    {/* carro de la grúa sobre la torre */}
                    <rect x={CX - 12} y="30" width="24" height="10" fill="#334155" />

                    {/* ---- Cimiento: medios económicos ---- */}
                    <g>
                        <polygon points={cim.left} fill="#1f2937" stroke="#475569" style={{ transition: 'all .6s cubic-bezier(.2,1.4,.4,1)' }} />
                        <polygon points={cim.right} fill="#111827" stroke="#475569" style={{ transition: 'all .6s cubic-bezier(.2,1.4,.4,1)' }} />
                        <polygon points={cim.top} fill="#334155" stroke="#64748b" style={{ transition: 'all .6s cubic-bezier(.2,1.4,.4,1)' }} />
                        <text x={CX + 190} y={cimTop + hCim / 2 + 22} fill="#94a3b8" fontSize="12" letterSpacing="2">MEDIOS ECONÓMICOS</text>
                        <text x={CX + 190} y={cimTop + hCim / 2 + 42} fill="#fff" fontSize="18" fontWeight="800">{ipremVisto} % IPREM</text>
                    </g>

                    {/* ---- Plantas ---- */}
                    {PLANTAS.map((pl, i) => {
                        const b = 150 - i * 18;
                        const cy = cimTop - (i + 1) * ALTO - i * 4;
                        const f = prisma(cy, b, ALTO - 6);
                        const activa = i < nivel;
                        const enFoco = foco === i;
                        const techo = cy - b / 2;
                        return (
                            <g key={pl.id} role="button" tabIndex={0} aria-label={`${pl.nombre}${activa ? '' : ' (no incluido)'}`}
                                onMouseEnter={() => setFoco(i)} onMouseLeave={() => setFoco(null)}
                                onFocus={() => setFoco(i)} onBlur={() => setFoco(null)}
                                onClick={() => tomarControl({ nivel: (i + 1) as Nivel })}
                                className="cursor-pointer outline-none">
                                {/* silueta del plano */}
                                <g stroke="#334155" strokeDasharray="5 4" fill="none">
                                    <polygon points={f.top} /><polygon points={f.left} /><polygon points={f.right} />
                                </g>

                                <AnimatePresence>
                                    {activa && (
                                        <motion.g key="obra" exit={{ opacity: 0, y: -60, transition: { duration: 0.35 } }}>
                                            {/* cable de la grúa: baja con la planta y se recoge */}
                                            <motion.line x1={CX} x2={CX} y1={40} stroke="#94a3b8" strokeWidth="1.5"
                                                initial={{ y2: techo - CAIDA }} animate={{ y2: [techo - CAIDA, techo, 44] }}
                                                transition={{ duration: dur, times: [0, 0.62, 1], ease: 'easeInOut' }} />
                                            {/* polvo al aterrizar */}
                                            <motion.ellipse cx={CX} cy={cy + b / 2 + ALTO - 6} rx={b} ry={b / 3} fill="#94a3b8"
                                                initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: [0, 0, 0.35, 0], scale: [0.6, 0.6, 1.15, 1.45] }}
                                                transition={{ duration: dur, times: [0, 0.6, 0.7, 1] }} />
                                            {/* la planta */}
                                            <motion.g initial={{ y: -CAIDA }} animate={{ y: [-CAIDA, 0, -6, 0] }}
                                                transition={{ duration: dur, times: [0, 0.62, 0.72, 0.82], ease: 'easeInOut' }}
                                                style={{ filter: enFoco ? 'drop-shadow(0 0 14px rgba(224,69,85,.75))' : undefined }}>
                                                <polygon points={f.left} fill={enFoco ? '#b91c2c' : '#9E0C1D'} stroke="#E04555" strokeWidth="1.2" />
                                                <polygon points={f.right} fill={enFoco ? '#8a0f1c' : '#6b0a15'} stroke="#E04555" strokeWidth="1.2" />
                                                <polygon points={f.top} fill={enFoco ? '#f05a6a' : '#E04555'} stroke="#fda4af" strokeWidth="1.2" />
                                                {/* gancho */}
                                                <path d={`M${CX - 6},${techo - 2} q6,-12 12,0`} stroke="#cbd5e1" strokeWidth="2" fill="none" />
                                                {/* ventanas que se encienden tras aterrizar */}
                                                {[0.14, 0.38, 0.62, 0.86].map((t, k) => {
                                                    const x0 = CX - b + t * b;
                                                    const y0 = cy + t * (b / 2) + 14;
                                                    return (
                                                        <motion.polygon key={`l${t}`} points={`${x0 - 6},${y0 - 3} ${x0 + 6},${y0 + 3} ${x0 + 6},${y0 + 23} ${x0 - 6},${y0 + 17}`}
                                                            fill="#fecdd3" initial={{ opacity: 0 }} animate={{ opacity: 0.75 }}
                                                            transition={{ delay: dur * 0.85 + k * 0.12 }} className="cp-luz" style={{ animationDelay: `${k * 0.4}s` }} />
                                                    );
                                                })}
                                                {[0.2, 0.5, 0.8].map((t, k) => {
                                                    const x0 = CX + t * b;
                                                    const y0 = cy + b / 2 - t * (b / 2) + 14;
                                                    return (
                                                        <motion.polygon key={`r${t}`} points={`${x0 - 6},${y0 + 3} ${x0 + 6},${y0 - 3} ${x0 + 6},${y0 + 17} ${x0 - 6},${y0 + 23}`}
                                                            fill="#fda4af" initial={{ opacity: 0 }} animate={{ opacity: 0.5 }}
                                                            transition={{ delay: dur * 0.9 + k * 0.12 }} />
                                                    );
                                                })}
                                            </motion.g>
                                        </motion.g>
                                    )}
                                </AnimatePresence>

                                {/* etiqueta lateral */}
                                <line x1={CX + b} y1={cy + 24} x2={CX + 190} y2={cy + 24} stroke={activa ? '#E04555' : '#334155'} strokeDasharray="2 4" />
                                <text x={CX + 196} y={cy + 20} fill={activa ? '#fff' : '#475569'} fontSize="16" fontWeight="700" style={{ transition: 'fill .4s' }}>{pl.nombre}</text>
                                <text x={CX + 196} y={cy + 38} fill={activa ? '#4ade80' : '#334155'} fontSize="11" letterSpacing="2" style={{ transition: 'fill .4s' }}>{activa ? '✓ INCLUIDO' : 'NO INCLUIDO'}</text>

                                {/* bandera */}
                                <AnimatePresence>
                                    {i === 2 && activa && (
                                        <motion.g key="bandera" initial={{ scaleY: 0, opacity: 0 }} animate={{ scaleY: 1, opacity: 1 }} exit={{ opacity: 0 }}
                                            transition={{ delay: dur * 0.9, type: 'spring', stiffness: 220, damping: 12 }}
                                            style={{ transformBox: 'fill-box', transformOrigin: 'bottom' }}>
                                            <line x1={CX} y1={techo + 4} x2={CX} y2={techo - 70} stroke="#e2e8f0" strokeWidth="2.5" />
                                            <motion.path d={`M${CX},${techo - 70} h42 l-9,10 l9,10 h-42 z`} fill="#CE1026"
                                                animate={{ skewY: [0, -6, 0, 4, 0] }} transition={{ duration: 2.4, repeat: Infinity }}
                                                style={{ transformBox: 'fill-box', transformOrigin: 'left' }} />
                                        </motion.g>
                                    )}
                                </AnimatePresence>
                            </g>
                        );
                    })}

                    {/* ---- Documentos subiendo hasta la planta más alta ---- */}
                    <line x1={CX - 205} y1={SUELO} x2={CX - 205} y2={cimTop - nivel * ALTO - 20} stroke="#475569" className="cp-flow" />
                    {[0, 1, 2].map((k) => (
                        <g key={k} className="cp-sube" style={{ animationDelay: `${k * 0.8}s`, ['--d' as string]: SUELO - (cimTop - nivel * ALTO) }}>
                            <rect x={CX - 212} y={SUELO - 8} width="14" height="18" rx="2" fill="#0f172a" stroke="#E04555" />
                            <line x1={CX - 209} y1={SUELO - 2} x2={CX - 201} y2={SUELO - 2} stroke="#E04555" />
                            <line x1={CX - 209} y1={SUELO + 3} x2={CX - 203} y2={SUELO + 3} stroke="#E04555" />
                        </g>
                    ))}

                    {/* ---- Quién viaja ---- */}
                    <g>
                        <AnimatePresence>
                            {Array.from({ length: fam + 1 }).map((_, k) => (
                                <Persona key={k} x={60 + k * 28} y={540} color={k === 0 ? '#E04555' : '#fda4af'} delay={k * 0.12} />
                            ))}
                        </AnimatePresence>
                        <text x="40" y="490" fill="#64748b" fontSize="11" letterSpacing="2">{fam === 0 ? 'TITULAR' : `TITULAR + ${fam} FAMILIAR${fam > 1 ? 'ES' : ''}`}</text>
                    </g>
                </svg>

                {/* tooltip de la planta en foco */}
                <AnimatePresence>
                    {foco !== null && (
                        <motion.div key={foco} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                            className="pointer-events-none absolute left-2 top-2 w-60 rounded-xl border border-primary/40 bg-background-dark/95 p-4 shadow-2xl backdrop-blur">
                            <p className="flex items-center gap-2 font-bold">
                                <span className="material-symbols-outlined text-[18px] text-primary-light">{PLANTAS[foco].icon}</span>{PLANTAS[foco].nombre}
                            </p>
                            <ul className="mt-2 space-y-1 text-[12px] font-light text-gray-300">
                                {PLANTAS[foco].incluye.map((x) => <li key={x}>· {x}</li>)}
                            </ul>
                            <p className="mt-2 text-[11px] text-gray-500">Clic para construir hasta aquí</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* ======= PANEL ======= */}
            <div className="rounded-2xl border border-surface-border bg-surface-dark/60 p-6">
                {/* narración de la demo */}
                <div className="flex items-center justify-between gap-3">
                    <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400">
                        {demo && !reduced ? <><span className="h-2 w-2 animate-pulse rounded-full bg-primary" />Demo en vivo</> : 'Tu configuración'}
                    </p>
                    {!reduced && (
                        <button type="button" onClick={() => { if (demo) tomarControl({}); else { setDemo(true); setEscena(0); setProg(0); } }}
                            className="inline-flex items-center gap-1.5 rounded-full border border-surface-border px-3 py-1 text-[11px] font-semibold text-gray-300 hover:border-primary/50 hover:text-white">
                            {demo ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}{demo ? 'Pausar' : 'Ver demo'}
                        </button>
                    )}
                </div>
                {/* barra de escenas (se queda en su sitio aunque no haya demo: sin saltos) */}
                <div className={`mt-3 grid grid-cols-4 gap-1 ${demo && !reduced ? '' : 'invisible'}`}>
                    {DEMO.map((_, k) => (
                        <div key={k} className="h-1 overflow-hidden rounded-full bg-surface-border">
                            <div className="h-full bg-primary" style={{ width: k < escena ? '100%' : k === escena ? `${prog * 100}%` : '0%' }} />
                        </div>
                    ))}
                </div>
                {(() => {
                    // En demo narra la escena; en manual describe el paquete elegido
                    const n = demo && !reduced ? DEMO[escena] : DEMO[nivel === 3 ? 3 : nivel - 1];
                    const clave = demo && !reduced ? `d${escena}` : `m${nivel}`;
                    return (
                        <AnimatePresence mode="wait">
                            <motion.div key={clave} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mt-4 min-h-[88px]">
                                <p className="text-lg font-bold">{n.titulo}</p>
                                <p className="mt-1 text-[13px] font-light leading-relaxed text-gray-400">{n.texto}</p>
                            </motion.div>
                        </AnimatePresence>
                    );
                })()}

                {/* pestañas de paquete */}
                <div role="tablist" aria-label="Paquete" className="mt-5 grid grid-cols-3 gap-2">
                    {PAQUETES.map((p, k) => {
                        const on = nivel === k + 1;
                        return (
                            <button key={p} type="button" role="tab" aria-selected={on} onClick={() => tomarControl({ nivel: (k + 1) as Nivel })}
                                className={`relative rounded-lg border px-2 py-2 text-left transition-colors ${on ? 'border-primary bg-primary/15' : 'border-surface-border hover:border-primary/50'}`}>
                                <span className="block text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500">Paquete {k + 1}</span>
                                <span className="block text-[12px] font-semibold leading-tight">{p}</span>
                            </button>
                        );
                    })}
                </div>

                {/* familiares */}
                <label htmlFor="cp-fam" className="mt-5 flex items-center justify-between text-[13px] font-semibold">
                    Familiares a cargo <span className="tabular-nums text-primary-light">{fam}</span>
                </label>
                <input id="cp-fam" type="range" min={0} max={4} step={1} value={fam}
                    onChange={(e) => tomarControl({ fam: Number(e.target.value) })}
                    className="mt-2 w-full accent-[#CE1026]" />
                <div className="mt-3 flex items-end gap-2">
                    <span className="text-4xl font-extrabold tabular-nums">{ipremVisto}</span>
                    <span className="mb-1 text-[13px] text-gray-400">% del IPREM</span>
                </div>
                <p className="text-[11px] text-gray-500">400 % titular{fam > 0 ? ` + ${fam} × 100 %` : ''} · referencia normativa general</p>

                {/* servicios que se van marcando */}
                <div className="mt-5 border-t border-surface-border pt-4">
                    <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400">Servicios activos · {servicios.length}</p>
                    <ul className="grid min-h-[132px] content-start gap-1.5 sm:grid-cols-2">
                        <AnimatePresence initial={false}>
                            {servicios.map(({ s, i }, k) => (
                                <motion.li key={s} layout initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }}
                                    transition={{ delay: reduced ? 0 : (k % 4) * 0.08 + 0.6 }}
                                    className="flex items-center gap-1.5 text-[12px] text-gray-300">
                                    <span className={`material-symbols-outlined text-[15px] ${i === 2 ? 'text-amber-300' : i === 1 ? 'text-rose-300' : 'text-primary-light'}`}>check_circle</span>{s}
                                </motion.li>
                            ))}
                        </AnimatePresence>
                    </ul>
                </div>
            </div>
        </div>
    );
}
