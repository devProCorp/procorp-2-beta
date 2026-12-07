'use client';

// ANIMACIÓN R-B — «Arma tu plataforma»: un local isométrico que se equipa.
// Cada módulo es un objeto del local (TPV en el mostrador, pantalla de cocina,
// kiosco en la entrada, web y app flotando, moto de reparto, tarjeta de
// puntos, estanterías de inventario y pantalla de KPIs). Al activarse cae con
// muelle y se conecta: los pedidos de cada canal viajan como puntos hasta la
// pantalla de cocina. Igual que el edificio de «Estudia en España»:
//   · DEMO narrada que arranca sola al entrar en pantalla y va sumando módulos.
//   · Al tocar un módulo la persona toma el control y arma su plataforma.
// SVG isométrico hecho a mano + framer-motion.

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { modulos, PRECIOS } from '@/lib/restaurantes';

// ---------- geometría isométrica ----------
const U = 44;
const OX = 400;
const OY = 185;
const iso = (gx: number, gy: number, gz: number) => {
    const x = OX + (gx - gy) * U * 0.866;
    const y = OY + (gx + gy) * U * 0.5 - gz * U;
    return `${Math.round(x * 10) / 10},${Math.round(y * 10) / 10}`;
};
const isoXY = (gx: number, gy: number, gz: number) => {
    const [x, y] = iso(gx, gy, gz).split(',').map(Number);
    return { x, y };
};

type Tono = { top: string; left: string; right: string; stroke: string };
const ROJO: Tono = { top: '#E04555', left: '#9E0C1D', right: '#6b0a15', stroke: '#fda4af' };
const GRIS: Tono = { top: '#334155', left: '#1f2937', right: '#111827', stroke: '#475569' };
const CLARO: Tono = { top: '#e2e8f0', left: '#94a3b8', right: '#64748b', stroke: '#f8fafc' };
const OSCURO: Tono = { top: '#1e293b', left: '#0f172a', right: '#0b1220', stroke: '#334155' };

function Caja({ g, s, t }: { g: [number, number, number]; s: [number, number, number]; t: Tono }) {
    const [x, y, z] = g;
    const [w, d, h] = s;
    return (
        <g stroke={t.stroke} strokeWidth="0.8" strokeLinejoin="round">
            <polygon points={`${iso(x, y + d, z + h)} ${iso(x + w, y + d, z + h)} ${iso(x + w, y + d, z)} ${iso(x, y + d, z)}`} fill={t.left} />
            <polygon points={`${iso(x + w, y, z + h)} ${iso(x + w, y + d, z + h)} ${iso(x + w, y + d, z)} ${iso(x + w, y, z)}`} fill={t.right} />
            <polygon points={`${iso(x, y, z + h)} ${iso(x + w, y, z + h)} ${iso(x + w, y + d, z + h)} ${iso(x, y + d, z + h)}`} fill={t.top} />
        </g>
    );
}
// Rectángulo pintado sobre la cara frontal (plano y = cte)
function Cara({ x, y, z, w, h, fill, op = 1 }: { x: number; y: number; z: number; w: number; h: number; fill: string; op?: number }) {
    return <polygon points={`${iso(x, y, z + h)} ${iso(x + w, y, z + h)} ${iso(x + w, y, z)} ${iso(x, y, z)}`} fill={fill} opacity={op} />;
}

// Rectángulo pintado sobre una cara lateral (plano x = cte), de y a y+w
function CaraX({ x, y, z, w, h, fill, op = 1, stroke }: { x: number; y: number; z: number; w: number; h: number; fill: string; op?: number; stroke?: string }) {
    return <polygon points={`${iso(x, y, z + h)} ${iso(x, y + w, z + h)} ${iso(x, y + w, z)} ${iso(x, y, z)}`} fill={fill} opacity={op} stroke={stroke} strokeWidth={stroke ? 1 : undefined} />;
}
// Texto pegado a la pared del fondo (plano y = cte): avanza en +x
function TextoPared({ x, y, z, children, size = 14, fill = '#fff', weight = 800, spacing = 2 }: { x: number; y: number; z: number; children: ReactNode; size?: number; fill?: string; weight?: number; spacing?: number }) {
    const p = isoXY(x, y, z);
    return <text transform={`matrix(0.866 0.5 0 1 ${p.x} ${p.y})`} fontSize={size} fill={fill} fontWeight={weight} letterSpacing={spacing}>{children}</text>;
}

const MADERA: Tono = { top: '#a16207', left: '#713f12', right: '#5a320e', stroke: '#ca8a04' };
const SILLA: Tono = { top: '#7c2d12', left: '#5a1f0b', right: '#431407', stroke: '#9a3412' };
const PARED: Tono = { top: '#334155', left: '#1a2436', right: '#141d2d', stroke: '#2b3a52' };
const ACERO: Tono = { top: '#94a3b8', left: '#64748b', right: '#475569', stroke: '#cbd5e1' };
const MACETA: Tono = { top: '#57534e', left: '#44403c', right: '#292524', stroke: '#78716c' };

// Mesa con dos sillas, mantel y platos
function Mesa({ x, y }: { x: number; y: number }) {
    const luz = isoXY(x, y, 0.3);
    return (
        <g>
            <ellipse cx={luz.x} cy={luz.y} rx="62" ry="30" fill="#f59e0b" opacity=".09" />
            <Caja g={[x - 0.2, y - 0.92, 0.75]} s={[0.4, 0.08, 0.55]} t={SILLA} />
            <Caja g={[x - 0.2, y - 0.9, 0.3]} s={[0.4, 0.4, 0.45]} t={SILLA} />
            <Caja g={[x - 0.07, y - 0.07, 0.3]} s={[0.14, 0.14, 0.72]} t={GRIS} />
            <Caja g={[x - 0.5, y - 0.5, 1.02]} s={[1, 1, 0.08]} t={MADERA} />
            <Caja g={[x - 0.32, y - 0.3, 1.1]} s={[0.26, 0.26, 0.03]} t={CLARO} />
            <Caja g={[x + 0.06, y + 0.04, 1.1]} s={[0.26, 0.26, 0.03]} t={CLARO} />
            <Caja g={[x + 0.2, y - 0.32, 1.1]} s={[0.09, 0.09, 0.22]} t={{ top: '#fecaca', left: '#b91c1c', right: '#7f1d1d', stroke: '#fca5a5' }} />
            <Caja g={[x - 0.2, y + 0.5, 0.3]} s={[0.4, 0.4, 0.45]} t={SILLA} />
            <Caja g={[x - 0.2, y + 0.82, 0.75]} s={[0.4, 0.08, 0.55]} t={SILLA} />
        </g>
    );
}

function Planta({ x, y }: { x: number; y: number }) {
    const a = isoXY(x + 0.25, y + 0.25, 1.15);
    return (
        <g>
            <Caja g={[x, y, 0.3]} s={[0.5, 0.5, 0.55]} t={MACETA} />
            <circle cx={a.x - 9} cy={a.y + 2} r="13" fill="#166534" />
            <circle cx={a.x + 9} cy={a.y} r="12" fill="#15803d" />
            <circle cx={a.x} cy={a.y - 12} r="13" fill="#16a34a" />
            <circle cx={a.x + 3} cy={a.y - 4} r="5" fill="#4ade80" opacity=".5" />
        </g>
    );
}

/** El restaurante: paredes, cocina, sala con mesas, carta, letrero, entrada y plantas. */
function Decorado() {
    return (
        <g>
            {/* suelo: madera en la sala, baldosa en la cocina */}
            <Caja g={[0, 0, 0]} s={[10, 8, 0.3]} t={{ top: '#2a1f1a', left: '#1c1512', right: '#15100d', stroke: '#3b2c24' }} />
            {Array.from({ length: 15 }).map((_, i) => {
                const y = 0.5 + i * 0.5;
                const a = isoXY(0, y, 0.3);
                const b = isoXY(10, y, 0.3);
                return <line key={`t${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#35281f" strokeWidth="1" />;
            })}
            <Caja g={[0.25, 0.25, 0.3]} s={[4.6, 2.2, 0.01]} t={{ top: '#1f2a3a', left: '#1f2a3a', right: '#1f2a3a', stroke: '#2c3b52' }} />
            {Array.from({ length: 9 }).map((_, i) => {
                const a = isoXY(0.25 + (i + 1) * 0.46, 0.25, 0.31);
                const b = isoXY(0.25 + (i + 1) * 0.46, 2.45, 0.31);
                return <line key={`k${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#2c3b52" strokeWidth="0.8" />;
            })}
            {Array.from({ length: 4 }).map((_, i) => {
                const a = isoXY(0.25, 0.25 + (i + 1) * 0.44, 0.31);
                const b = isoXY(4.85, 0.25 + (i + 1) * 0.44, 0.31);
                return <line key={`kk${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#2c3b52" strokeWidth="0.8" />;
            })}

            {/* pared izquierda: ventanas y cuadros */}
            <Caja g={[0, 0, 0.3]} s={[0.25, 8, 3]} t={PARED} />
            <CaraX x={0.251} y={1.0} z={1.2} w={1.6} h={1.5} fill="#1e3a5f" stroke="#475569" />
            <CaraX x={0.252} y={1.78} z={1.2} w={0.04} h={1.5} fill="#475569" />
            <CaraX x={0.251} y={6.3} z={1.4} w={1.2} h={1.2} fill="#1e3a5f" stroke="#475569" />
            <CaraX x={0.251} y={0.3} z={0.3} w={7.7} h={0.08} fill="#9E0C1D" op={0.8} />

            {/* pared del fondo: letrero, carta y franja de marca */}
            <Caja g={[0.25, 0, 0.3]} s={[9.75, 0.25, 3]} t={PARED} />
            <Cara x={0.3} y={0.251} z={0.3} w={9.6} h={0.08} fill="#9E0C1D" op={0.8} />
            <Cara x={4.95} y={0.251} z={2.55} w={3.9} h={0.6} fill="#0B1522" />
            <Cara x={4.95} y={0.252} z={2.55} w={3.9} h={0.05} fill="#E04555" />
            <TextoPared x={5.2} y={0.26} z={2.72} size={17} fill="#fda4af" spacing={3}>TU RESTAURANTE</TextoPared>
            <Cara x={7.7} y={0.251} z={1.3} w={1.9} h={1.05} fill="#0f172a" />
            <TextoPared x={7.85} y={0.26} z={2.12} size={10} fill="#fbbf24" spacing={2}>CARTA</TextoPared>
            {[0, 1, 2, 3].map((i) => <Cara key={i} x={7.85} y={0.252} z={1.45 + i * 0.13} w={i % 2 ? 1.1 : 1.45} h={0.04} fill="#94a3b8" op={0.7} />)}
            {/* lámparas colgantes */}
            {[5.6, 6.6].map((x) => {
                const top = isoXY(x, 0.25, 3.3);
                const l = isoXY(x, 0.6, 2.35);
                return (
                    <g key={x}>
                        <line x1={top.x} y1={top.y} x2={l.x} y2={l.y - 6} stroke="#475569" />
                        <path d={`M${l.x - 9},${l.y} L${l.x - 4},${l.y - 8} L${l.x + 4},${l.y - 8} L${l.x + 9},${l.y} Z`} fill="#f59e0b" />
                        <circle cx={l.x} cy={l.y + 4} r="10" fill="#fbbf24" opacity=".25" />
                    </g>
                );
            })}

            {/* plantas */}
            <Planta x={9.2} y={0.45} />
            <Planta x={0.45} y={7.2} />

            {/* mesas de la sala */}
            <Mesa x={2.8} y={4.4} />
            <Mesa x={4.9} y={6.4} />
            <Mesa x={7.3} y={6.3} />

            {/* entrada con alfombra */}
            <Caja g={[9.35, 4.4, 0.3]} s={[0.6, 1.4, 0.02]} t={{ top: '#9E0C1D', left: '#6b0a15', right: '#6b0a15', stroke: '#CE1026' }} />
        </g>
    );
}

// ---------- objetos de cada módulo ----------
// Orden = orden de pintado (de fondo a frente; los flotantes al final se pintan encima)
type Obj = { id: string; ancla: [number, number, number]; flota?: boolean; dibujo: ReactNode; canal?: boolean };

const OBJETOS: Obj[] = [
    {
        id: 'kds', ancla: [2, 0.8, 2.7], dibujo: (
            <g>
                <Caja g={[0.3, 0.3, 0.3]} s={[4.2, 0.35, 2.4]} t={GRIS} />
                <Caja g={[0.7, 0.9, 0.3]} s={[3, 1, 1]} t={OSCURO} />
                {[1.1, 2, 2.9].map((x) => <Caja key={x} g={[x, 1.1, 1.3]} s={[0.5, 0.5, 0.12]} t={GRIS} />)}
                <Caja g={[1.1, 0.65, 1.5]} s={[2.2, 0.1, 1]} t={OSCURO} />
                <Cara x={1.15} y={0.75} z={1.55} w={2.1} h={0.9} fill="#CE1026" op={0.85} />
                {[0, 1, 2].map((c) => <Cara key={c} x={1.25 + c * 0.68} y={0.751} z={1.65} w={0.55} h={0.68} fill={c === 2 ? '#22c55e' : '#fecdd3'} op={0.9} />)}
                {/* campana extractora */}
                <Caja g={[0.8, 0.3, 2.78]} s={[2.9, 0.85, 0.3]} t={ACERO} />
                {/* ollas y sartén con vapor */}
                {[1.1, 2, 2.9].map((x, i) => (
                    <g key={`o${x}`}>
                        <Caja g={[x + 0.08, 1.18, 1.42]} s={[0.34, 0.34, i === 1 ? 0.08 : 0.28]} t={ACERO} />
                        {(() => {
                            const v = isoXY(x + 0.25, 1.35, i === 1 ? 1.55 : 1.75);
                            return (
                                <g className="cpr-vapor" style={{ animationDelay: `${i * 0.5}s` }}>
                                    <path d={`M${v.x - 4},${v.y} q-5,-8 0,-16 q5,-8 0,-16`} fill="none" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" opacity=".55" />
                                    <path d={`M${v.x + 5},${v.y - 2} q-5,-8 0,-14 q5,-7 0,-14`} fill="none" stroke="#e2e8f0" strokeWidth="1.6" strokeLinecap="round" opacity=".4" />
                                </g>
                            );
                        })()}
                    </g>
                ))}
            </g>
        ),
    },
    {
        id: 'inventario', ancla: [0.7, 4.7, 2.3], dibujo: (
            <g>
                <Caja g={[0.3, 3.4, 0.3]} s={[0.8, 2.6, 2.1]} t={OSCURO} />
                {[0.5, 1.2, 1.9].map((z) => [3.6, 4.4, 5.2].map((y) => <Caja key={`${z}${y}`} g={[0.45, y, 0.3 + z - 0.15]} s={[0.5, 0.6, 0.45]} t={ROJO} />))}
            </g>
        ),
    },
    {
        id: 'tpv', ancla: [7, 3.4, 2.2], dibujo: (
            <g>
                <Caja g={[5.6, 3, 0.3]} s={[3, 1, 1.1]} t={GRIS} />
                <Caja g={[6.4, 3.25, 1.4]} s={[0.9, 0.12, 0.75]} t={OSCURO} />
                <Cara x={6.45} y={3.37} z={1.45} w={0.8} h={0.65} fill="#E04555" />
                <Caja g={[7.6, 3.3, 1.4]} s={[0.5, 0.4, 0.25]} t={CLARO} />
            </g>
        ),
    },
    {
        id: 'kiosco', canal: true, ancla: [9, 6.6, 2.6], dibujo: (
            <g>
                <Caja g={[8.7, 6.2, 0.3]} s={[0.75, 0.55, 2.4]} t={OSCURO} />
                <Cara x={8.78} y={6.751} z={1.2} w={0.6} h={1.3} fill="#E04555" />
                <Cara x={8.85} y={6.752} z={1.35} w={0.46} h={0.25} fill="#fecdd3" />
                <Cara x={8.85} y={6.752} z={1.75} w={0.46} h={0.5} fill="#fecdd3" op={0.6} />
            </g>
        ),
    },
    {
        id: 'web', canal: true, flota: true, ancla: [2.4, 9.1, 3.4], dibujo: (
            <g>
                <Caja g={[1.1, 9, 1.4]} s={[2.6, 0.12, 1.7]} t={OSCURO} />
                <Cara x={1.15} y={9.121} z={2.8} w={2.5} h={0.25} fill="#475569" />
                <Cara x={1.25} y={9.122} z={1.55} w={1.1} h={1.1} fill="#E04555" op={0.85} />
                <Cara x={2.45} y={9.122} z={2.2} w={1.1} h={0.18} fill="#e2e8f0" />
                <Cara x={2.45} y={9.122} z={1.9} w={0.8} h={0.14} fill="#94a3b8" />
                <Cara x={2.45} y={9.122} z={1.55} w={0.7} h={0.22} fill="#CE1026" />
            </g>
        ),
    },
    {
        id: 'app', canal: true, flota: true, ancla: [13.5, 3.4, 3.5], dibujo: (
            <g>
                <Caja g={[13.2, 3.2, 2.1]} s={[0.7, 0.14, 1.4]} t={OSCURO} />
                <Cara x={13.25} y={3.341} z={2.18} w={0.6} h={1.24} fill="#E04555" />
                <Cara x={13.32} y={3.342} z={2.95} w={0.46} h={0.3} fill="#fecdd3" />
                <Cara x={13.32} y={3.342} z={2.3} w={0.46} h={0.14} fill="#fff" />
            </g>
        ),
    },
    {
        id: 'delivery', canal: true, ancla: [11.3, 6.3, 1.4], dibujo: (
            <g>
                <Caja g={[10.8, 5.9, 0]} s={[1.5, 0.45, 0.35]} t={GRIS} />
                <Caja g={[10.9, 5.95, 0.35]} s={[0.7, 0.35, 0.35]} t={ROJO} />
                <Caja g={[11.7, 5.95, 0.35]} s={[0.55, 0.35, 0.8]} t={ROJO} />
                <Caja g={[12.1, 6.0, 0.35]} s={[0.15, 0.25, 1.0]} t={CLARO} />
            </g>
        ),
    },
    {
        id: 'fidelizacion', flota: true, ancla: [6, 9.1, 2.4], dibujo: (
            <g>
                <Caja g={[5.5, 9, 1.1]} s={[1.2, 0.1, 1.1]} t={CLARO} />
                {[[0, 0], [0.5, 0], [0, 0.5], [0.25, 0.25], [0.5, 0.5]].map(([a, b], i) => (
                    <Cara key={i} x={5.6 + a} y={9.101} z={1.25 + b} w={0.32} h={0.32} fill="#0b1522" />
                ))}
                <Cara x={6.42} y={9.102} z={1.75} w={0.2} h={0.2} fill="#CE1026" />
            </g>
        ),
    },
    {
        id: 'kpis', flota: true, ancla: [3.4, 1.4, 6.6], dibujo: (
            <g>
                <Caja g={[1.9, 1.2, 4.6]} s={[3.2, 0.15, 1.8]} t={OSCURO} />
                {[0.4, 0.6, 0.5, 0.8, 0.7, 1].map((h, i) => (
                    <Cara key={i} x={2.1 + i * 0.48} y={1.351} z={4.75} w={0.3} h={1.4 * h} fill={i === 5 ? '#E04555' : '#475569'} />
                ))}
            </g>
        ),
    },
];

const DEMO: { on: string[]; titulo: string; texto: string }[] = [
    { on: ['tpv', 'kds'], titulo: 'El núcleo: caja y cocina', texto: 'TPV con cierre de caja e impresora, y la pantalla de cocina por estaciones. Todo conectado en tiempo real.' },
    { on: ['tpv', 'kds', 'kiosco'], titulo: '+ Kiosco de autopedido', texto: 'El cliente pide y paga solo. Menos colas en el mostrador y el pedido llega directo a cocina.' },
    { on: ['tpv', 'kds', 'kiosco', 'web', 'app'], titulo: '+ Tu web y tu app', texto: 'Tu marca en App Store, Google Play y tu web. Pedidos directos sin comisión de plataforma.' },
    { on: ['tpv', 'kds', 'kiosco', 'web', 'app', 'delivery'], titulo: '+ Delivery integrado', texto: 'Riders de Uber Direct bajo demanda y los pedidos de Uber Eats en la misma cocina.' },
    { on: ['tpv', 'kds', 'kiosco', 'web', 'app', 'delivery', 'fidelizacion'], titulo: '+ Fidelización', texto: 'Puntos con QR, cupón de bienvenida y campañas: el cliente vuelve y pide directo.' },
    { on: modulos.map((m) => m.id), titulo: '+ Inventario y KPIs', texto: 'Recetas, márgenes y mermas, y un panel con tus ventas, ticket medio y productos estrella.' },
];
const ESCENA_MS = 3800;
const NUCLEO = ['tpv', 'kds'];

export default function ConstructorPlataforma() {
    const reduced = useReducedMotion();
    const raiz = useRef<HTMLDivElement>(null);
    const visible = useInView(raiz, { amount: 0.35 });

    const [escena, setEscena] = useState(0);
    const [demo, setDemo] = useState(true);
    const [manual, setManual] = useState<string[]>(NUCLEO);
    const [foco, setFoco] = useState<string | null>(null);
    const [prog, setProg] = useState(0);
    const [modelo, setModelo] = useState<'fijo' | 'porcentaje'>('fijo');

    const corriendo = demo && visible && !reduced;
    const t0 = useRef<number | null>(null);
    useEffect(() => {
        if (!corriendo) return;
        let id = 0;
        t0.current = null;
        const tick = (now: number) => {
            if (t0.current === null) t0.current = now;
            const v = (now - t0.current) / ESCENA_MS;
            if (v >= 1) { t0.current = now; setProg(0); setEscena((e) => (e + 1) % DEMO.length); } else setProg(v);
            id = requestAnimationFrame(tick);
        };
        id = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(id);
    }, [corriendo]);

    const activos = demo && !reduced ? DEMO[escena].on : manual;
    const on = (id: string) => activos.includes(id);
    const alternar = (id: string) => {
        if (NUCLEO.includes(id)) return;
        const base = demo && !reduced ? DEMO[escena].on : manual;
        setManual(base.includes(id) ? base.filter((x) => x !== id) : [...base, id]);
        setDemo(false);
    };

    const kds = isoXY(2.2, 0.75, 2.0);
    const canalesActivos = OBJETOS.filter((o) => o.canal && on(o.id));
    const mf = (id: string) => modulos.find((m) => m.id === id)!;
    const narr = demo && !reduced ? DEMO[escena] : { titulo: `Tu plataforma · ${activos.length} módulos`, texto: 'Activa o quita módulos para ver cómo se equipa tu local. El núcleo (caja y cocina) siempre va incluido.' };

    return (
        <div ref={raiz} className="grid items-center gap-8 lg:grid-cols-[1.35fr_1fr]">
            {/* ======= LOCAL ======= */}
            <div className="relative">
                <svg viewBox="70 -40 790 640" className="mx-auto block h-auto max-h-[580px] w-full select-none" role="group" aria-label={`Local equipado con ${activos.length} módulos`}>
                    <style>{`
                        .cpr-flota{animation:cpr-flota 3.4s ease-in-out infinite}
                        @keyframes cpr-flota{50%{transform:translateY(-8px)}}
                        .cpr-vapor{animation:cpr-vapor 2.4s ease-out infinite}
                        @keyframes cpr-vapor{0%{transform:translateY(4px);opacity:0}30%{opacity:1}100%{transform:translateY(-14px);opacity:0}}
                        @media (prefers-reduced-motion: reduce){.cpr-flota,.cpr-vapor{animation:none}}
                    `}</style>
                    <defs>
                        <radialGradient id="cpr-halo"><stop offset="0" stopColor="#CE1026" stopOpacity=".3" /><stop offset="1" stopColor="#CE1026" stopOpacity="0" /></radialGradient>
                        <pattern id="cpr-grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#16243a" /></pattern>
                    </defs>
                    <rect y="-40" width="900" height="640" fill="url(#cpr-grid)" />
                    <ellipse cx="420" cy="420" rx="420" ry="150" fill="url(#cpr-halo)" />

                    <Decorado />

                    {/* siluetas de lo que falta */}
                    {OBJETOS.filter((o) => !on(o.id)).map((o) => {
                        const a = isoXY(...o.ancla);
                        return (
                            <g key={`f${o.id}`} onClick={() => alternar(o.id)} className="cursor-pointer">
                                <circle cx={a.x} cy={a.y} r="18" fill="none" stroke="#334155" strokeDasharray="3 4" />
                                <text x={a.x} y={a.y + 5} textAnchor="middle" fill="#475569" fontSize="16" fontWeight="700">+</text>
                            </g>
                        );
                    })}

                    {/* módulos activos */}
                    <AnimatePresence>
                        {OBJETOS.filter((o) => on(o.id)).map((o, k) => (
                            <motion.g key={o.id}
                                initial={{ y: -140, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -80, opacity: 0, transition: { duration: 0.3 } }}
                                transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 170, damping: 15, delay: k * 0.03 }}
                                onMouseEnter={() => setFoco(o.id)} onMouseLeave={() => setFoco(null)} onClick={() => alternar(o.id)}
                                className="cursor-pointer"
                                style={{ filter: foco === o.id ? 'drop-shadow(0 0 14px rgba(224,69,85,.8))' : undefined }}>
                                <g className={o.flota ? 'cpr-flota' : undefined}>{o.dibujo}</g>
                            </motion.g>
                        ))}
                    </AnimatePresence>

                    {/* pedidos viajando de cada canal a la cocina */}
                    {!reduced && canalesActivos.map((o, i) => {
                        const a = isoXY(...o.ancla);
                        return [0, 1].map((r) => (
                            <motion.circle key={`${o.id}${r}`} r="5" fill="#fff" stroke="#E04555" strokeWidth="2"
                                initial={{ cx: a.x, cy: a.y, opacity: 0 }}
                                animate={{ cx: [a.x, (a.x + kds.x) / 2, kds.x], cy: [a.y, Math.min(a.y, kds.y) - 60, kds.y], opacity: [0, 1, 1, 0] }}
                                transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.45 + r * 1.1, ease: 'easeInOut' }} />
                        ));
                    })}

                    {/* etiqueta del módulo en foco */}
                    {foco && (() => {
                        const o = OBJETOS.find((x) => x.id === foco)!;
                        const a = isoXY(...o.ancla);
                        const m = mf(foco);
                        const ancho = m.nombre.length * 8.5 + 30;
                        return (
                            <g pointerEvents="none">
                                <rect x={a.x - ancho / 2} y={a.y - 58} width={ancho} height="30" rx="15" fill="#0B1522" stroke="#E04555" />
                                <text x={a.x} y={a.y - 38} textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">{m.nombre}</text>
                            </g>
                        );
                    })()}
                </svg>
            </div>

            {/* ======= PANEL ======= */}
            <div className="rounded-2xl border border-surface-border bg-surface-dark/60 p-6">
                <div className="flex items-center justify-between gap-3">
                    <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400">
                        {demo && !reduced ? <><span className="h-2 w-2 animate-pulse rounded-full bg-primary" />Demo en vivo</> : 'Tu configuración'}
                    </p>
                    {!reduced && (
                        <button type="button" onClick={() => { if (demo) { setManual(DEMO[escena].on); setDemo(false); } else { setDemo(true); setEscena(0); setProg(0); } }}
                            className="inline-flex items-center gap-1.5 rounded-full border border-surface-border px-3 py-1 text-[11px] font-semibold text-gray-300 hover:border-primary/50 hover:text-white">
                            {demo ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}{demo ? 'Pausar' : 'Ver demo'}
                        </button>
                    )}
                </div>
                <div className={`mt-3 grid grid-cols-6 gap-1 ${demo && !reduced ? '' : 'invisible'}`}>
                    {DEMO.map((_, k) => (
                        <div key={k} className="h-1 overflow-hidden rounded-full bg-surface-border">
                            <div className="h-full bg-primary" style={{ width: k < escena ? '100%' : k === escena ? `${prog * 100}%` : '0%' }} />
                        </div>
                    ))}
                </div>
                <AnimatePresence mode="wait">
                    <motion.div key={demo ? `d${escena}` : 'm'} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mt-4 min-h-[84px]">
                        <p className="text-lg font-bold">{narr.titulo}</p>
                        <p className="mt-1 text-[13px] font-light leading-relaxed text-gray-400">{narr.texto}</p>
                    </motion.div>
                </AnimatePresence>

                {/* interruptores de módulos */}
                <ul className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {modulos.map((m) => {
                        const activo = on(m.id);
                        const nuc = NUCLEO.includes(m.id);
                        return (
                            <li key={m.id}>
                                <button type="button" onClick={() => alternar(m.id)} disabled={nuc}
                                    onMouseEnter={() => setFoco(m.id)} onMouseLeave={() => setFoco(null)}
                                    className={`flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[12px] font-semibold transition-colors ${activo ? 'border-primary/60 bg-primary/10 text-white' : 'border-surface-border text-gray-500 hover:border-primary/40 hover:text-gray-300'}`}>
                                    <span className={`material-symbols-outlined text-[18px] ${activo ? 'text-primary-light' : ''}`}>{m.icon}</span>
                                    <span className="flex-1 leading-tight">{m.nombre}</span>
                                    {nuc ? <span className="text-[9px] uppercase tracking-wider text-gray-500">Núcleo</span> : (
                                        <span className={`relative h-4 w-7 rounded-full transition-colors ${activo ? 'bg-primary' : 'bg-gray-700'}`}>
                                            <span className={`absolute top-0.5 h-3 w-3 rounded-full bg-white transition-all ${activo ? 'left-3.5' : 'left-0.5'}`} />
                                        </span>
                                    )}
                                </button>
                            </li>
                        );
                    })}
                </ul>

                {/* resumen comercial */}
                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-surface-border pt-4">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500">Módulos</p>
                        <p className="text-3xl font-extrabold tabular-nums">{activos.length}<span className="text-base text-gray-500">/{modulos.length}</span></p>
                    </div>
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500">Canales de venta</p>
                        <p className="text-3xl font-extrabold tabular-nums">{canalesActivos.length + 1}</p>
                    </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-1 rounded-lg bg-background-dark/60 p-1 text-[11px] font-bold">
                    {(['fijo', 'porcentaje'] as const).map((m) => (
                        <button key={m} type="button" onClick={() => setModelo(m)}
                            className={`rounded-md px-2 py-1.5 transition-colors ${modelo === m ? 'bg-primary text-white' : 'text-gray-400 hover:text-white'}`}>
                            {m === 'fijo' ? 'Instalación + mensualidad' : '% por pedido'}
                        </button>
                    ))}
                </div>
                <p className="mt-2 text-[12px] text-gray-400">
                    {modelo === 'fijo'
                        ? `Pago único de puesta en marcha + mensualidad por ${activos.length} módulos${PRECIOS.mensualidadDesde !== null ? ` (desde ${PRECIOS.mensualidadDesde} €/mes)` : ' · precio a medida'}.`
                        : `Solo pagas un ${PRECIOS.porcentajePedido ?? 'pequeño'} % por cada pedido online, muy por debajo de la comisión de las plataformas.`}
                    {' '}<a href="#precios" className="font-semibold text-primary-light hover:underline">Ver precios ↓</a>
                </p>
            </div>
        </div>
    );
}
