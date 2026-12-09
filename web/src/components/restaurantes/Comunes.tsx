'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useMotionValueEvent, useReducedMotion, useSpring } from 'framer-motion';
import { Resaltado } from '@/components/europa/Comunes';
import Image from 'next/image';
import { CASO_AS, aviso, COMISION_PLATAFORMAS, faqs, modelosCobro, paraQuien, pasosArranque, PRECIOS, reemplaza, WHATSAPP_RESTAURANTES } from '@/lib/restaurantes';


const eur = (n: number) => new Intl.NumberFormat('es-ES', { maximumFractionDigits: 0 }).format(n);

export function BotonesCtaRest({ className = '' }: { className?: string }) {
    return (
        <div className={`flex flex-wrap gap-4 ${className}`}>
            <a href={WHATSAPP_RESTAURANTES} target="_blank" rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-primary-light/30 bg-primary px-6 text-[12px] font-bold uppercase tracking-[0.2em] text-white transition-all hover:bg-primary-light glow-primary glow-primary-hover">
                <span className="material-symbols-outlined text-[20px]">play_circle</span>Pedir una demo
            </a>
            <Link href="/contact"
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-surface-border px-6 text-[12px] font-bold uppercase tracking-[0.2em] text-gray-300 transition-all hover:border-primary/50 hover:bg-surface-dark hover:text-white">
                Hablar con ventas<span className="material-symbols-outlined text-[18px]">arrow_right_alt</span>
            </Link>
        </div>
    );
}

// Número que cuenta hasta su valor
function Cuenta({ valor, className = '' }: { valor: number; className?: string }) {
    const m = useSpring(valor, { stiffness: 80, damping: 20 });
    const [v, setV] = useState(valor);
    useMotionValueEvent(m, 'change', (x) => setV(Math.round(x)));
    useEffect(() => { m.set(valor); }, [valor, m]);
    return <span className={`tabular-nums ${className}`}>{eur(v)}</span>;
}

/** Dos modelos de cobro + calculadora de lo que hoy se paga en comisiones. */
export function ModelosCobro() {
    const [modelo, setModelo] = useState<'fijo' | 'porcentaje'>('fijo');
    const [pedidos, setPedidos] = useState(800);
    const [ticket, setTicket] = useState(22);
    const ventas = pedidos * ticket;
    const comision = (ventas * COMISION_PLATAFORMAS) / 100;
    const nuestro = PRECIOS.porcentajePedido !== null ? (ventas * PRECIOS.porcentajePedido) / 100 : null;

    return (
        <section id="precios" className="scroll-mt-24 border-t border-surface-border px-6 py-24 md:px-10">
            <div className="mx-auto max-w-7xl">
                <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">Paga como <Resaltado>te convenga</Resaltado></h2>
                <p className="mt-4 max-w-2xl border-l-4 border-primary pl-6 text-[15px] font-light leading-relaxed text-gray-400">
                    Puesta en marcha con tu marca y después, tú eliges: una mensualidad fija o un porcentaje por pedido.
                </p>

                <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
                    {/* modelos */}
                    <div className="space-y-4">
                        {modelosCobro.map((m) => {
                            const on = modelo === m.id;
                            const precio = m.id === 'fijo'
                                ? (PRECIOS.mensualidadDesde !== null ? `Desde ${eur(PRECIOS.mensualidadDesde)} €/mes` : 'Mensualidad a medida')
                                : (PRECIOS.porcentajePedido !== null ? `${PRECIOS.porcentajePedido} % por pedido` : '% a medida');
                            return (
                                <button key={m.id} type="button" onClick={() => setModelo(m.id as 'fijo' | 'porcentaje')}
                                    className={`w-full rounded-2xl border p-6 text-left transition-all ${on ? 'border-primary bg-gradient-to-br from-primary/20 to-surface-dark shadow-[0_0_40px_rgba(206,16,38,0.2)]' : 'border-surface-border bg-surface-dark/50 hover:border-primary/40'}`}>
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="flex items-center gap-3">
                                            <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${on ? 'bg-primary text-white' : 'bg-surface-dark text-primary-light'}`}>
                                                <span className="material-symbols-outlined">{m.icon}</span>
                                            </span>
                                            <span>
                                                <span className="block text-lg font-bold">{m.nombre}</span>
                                                <span className="block text-[13px] text-gray-400">{m.tagline}</span>
                                            </span>
                                        </span>
                                        <span className={`h-5 w-5 shrink-0 rounded-full border-2 ${on ? 'border-primary bg-primary shadow-[inset_0_0_0_3px_#0B1522]' : 'border-gray-600'}`} />
                                    </div>
                                    <ul className="mt-4 space-y-1.5">
                                        {m.puntos.map((x) => (
                                            <li key={x} className="flex gap-2 text-[13px] font-light text-gray-300"><span className="material-symbols-outlined text-[16px] text-primary-light">check</span>{x}</li>
                                        ))}
                                    </ul>
                                    <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.15em] text-primary-light">{precio}</p>
                                </button>
                            );
                        })}
                        <p className="text-[12px] text-gray-500">
                            Puesta en marcha: {PRECIOS.instalacion !== null ? `${eur(PRECIOS.instalacion)} € (pago único)` : 'presupuesto según tu local y módulos'}. Precios sin IVA.
                        </p>
                    </div>

                    {/* calculadora */}
                    <div className="glass-panel rounded-[1.5rem] border border-surface-border/60 p-8">
                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400">Calcula tu ahorro</p>
                        <h3 className="mt-2 text-2xl font-bold">¿Cuánto dejas hoy en comisiones?</h3>
                        <label htmlFor="rc-ped" className="mt-6 flex justify-between text-[13px] font-semibold">Pedidos online al mes <span className="tabular-nums text-primary-light">{eur(pedidos)}</span></label>
                        <input id="rc-ped" type="range" min={100} max={5000} step={50} value={pedidos} onChange={(e) => setPedidos(Number(e.target.value))} className="mt-2 w-full accent-[#CE1026]" />
                        <label htmlFor="rc-tk" className="mt-5 flex justify-between text-[13px] font-semibold">Ticket medio <span className="tabular-nums text-primary-light">{ticket} €</span></label>
                        <input id="rc-tk" type="range" min={8} max={60} step={1} value={ticket} onChange={(e) => setTicket(Number(e.target.value))} className="mt-2 w-full accent-[#CE1026]" />

                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            <div className="rounded-xl border border-surface-border bg-background-dark/60 p-4">
                                <p className="text-[11px] uppercase tracking-[0.15em] text-gray-500">Ventas online / mes</p>
                                <p className="mt-1 text-2xl font-extrabold"><Cuenta valor={ventas} /> €</p>
                            </div>
                            <div className="rounded-xl border border-primary/40 bg-primary/10 p-4">
                                <p className="text-[11px] uppercase tracking-[0.15em] text-primary-light">Comisión plataformas (~{COMISION_PLATAFORMAS} %)</p>
                                <p className="mt-1 text-2xl font-extrabold text-white"><Cuenta valor={comision} /> €</p>
                            </div>
                        </div>
                        {/* barra comparativa */}
                        <div className="mt-6">
                            <div className="flex h-9 overflow-hidden rounded-lg bg-surface-border text-[11px] font-bold">
                                <motion.div className="flex items-center justify-center bg-green-500/80 text-background-dark" animate={{ width: `${100 - COMISION_PLATAFORMAS}%` }}>Para ti</motion.div>
                                <motion.div className="flex items-center justify-center bg-primary text-white" animate={{ width: `${COMISION_PLATAFORMAS}%` }}>Plataforma</motion.div>
                            </div>
                            <p className="mt-2 text-[12px] text-gray-500">De cada 100 € vendidos por una plataforma, unos {COMISION_PLATAFORMAS} € se van en comisión.</p>
                        </div>
                        <div className="mt-6 rounded-xl border border-green-500/30 bg-green-500/10 p-4">
                            {nuestro !== null ? (
                                <p className="text-[14px] text-green-100">Con PRO CORP al {PRECIOS.porcentajePedido} % pagarías <b><Cuenta valor={nuestro} /> €</b>: <b>ahorras <Cuenta valor={comision - nuestro} /> € al mes</b>.</p>
                            ) : (
                                <p className="text-[14px] text-green-100">Cada pedido que pase a tu web o tu app deja de pagar esa comisión. <b>Hasta <Cuenta valor={comision * 12} /> € al año</b> que hoy se quedan en la plataforma.</p>
                            )}
                        </div>
                        <a href={WHATSAPP_RESTAURANTES} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-primary-light hover:text-white">
                            Quiero mi propuesta <span className="material-symbols-outlined text-[18px]">arrow_right_alt</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export function FaqRest() {
    const [abierta, setAbierta] = useState<number | null>(0);
    return (
        <section className="border-t border-surface-border px-6 py-24 md:px-10">
            <div className="mx-auto max-w-4xl">
                <h2 className="mb-10 text-4xl font-extrabold tracking-tight">Preguntas <Resaltado>frecuentes</Resaltado></h2>
                <div className="divide-y divide-surface-border rounded-2xl border border-surface-border bg-surface-dark/40">
                    {faqs.map((f, i) => {
                        const open = abierta === i;
                        return (
                            <div key={f.q}>
                                <button type="button" aria-expanded={open} onClick={() => setAbierta(open ? null : i)}
                                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-[15px] font-semibold text-white hover:text-primary-light">
                                    {f.q}<span className={`material-symbols-outlined shrink-0 text-primary-light transition-transform ${open ? 'rotate-45' : ''}`}>add</span>
                                </button>
                                {open && <p className="px-6 pb-6 text-[14px] font-light leading-relaxed text-gray-400">{f.a}</p>}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export function CierreRest() {
    return (
        <>
            <section className="px-6 py-24 md:px-10">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-primary/30 bg-gradient-to-br from-primary/20 via-surface-dark to-background-dark p-10 md:p-16">
                    <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/30 blur-[100px]" />
                    <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                        <div className="max-w-2xl">
                            <h2 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">Míralo funcionando en un restaurante real</h2>
                            <p className="mt-4 text-[16px] font-light leading-relaxed text-gray-300">AS Burger ya opera con esta plataforma en Madrid. Te hacemos una demostración en vivo de kiosco, caja, cocina y app.</p>
                        </div>
                        <BotonesCtaRest />
                    </div>
                </div>
            </section>
            <section className="px-6 pb-20 md:px-10">
                <div className="mx-auto flex max-w-7xl gap-4 rounded-2xl border border-surface-border bg-surface-dark/60 p-6 text-[13px] font-light leading-relaxed text-gray-400">
                    <span className="material-symbols-outlined shrink-0 text-gray-500">info</span>
                    <p>{aviso}</p>
                </div>
            </section>
        </>
    );
}

/** Para quién es + qué herramientas reemplaza. */
export function SeccionParaQuien() {
    return (
        <section className="border-t border-surface-border px-6 py-24 md:px-10">
            <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
                <div>
                    <h2 className="mb-8 text-4xl font-extrabold tracking-tight">¿Para <Resaltado>quién</Resaltado> es?</h2>
                    <div className="space-y-4">
                        {paraQuien.map((p) => (
                            <div key={p.title} className="flex gap-4 rounded-2xl border border-surface-border bg-surface-dark/50 p-5">
                                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary-light"><span className="material-symbols-outlined">{p.icon}</span></span>
                                <div><h3 className="font-bold">{p.title}</h3><p className="text-[14px] font-light text-gray-400">{p.desc}</p></div>
                            </div>
                        ))}
                    </div>
                </div>
                <div>
                    <h2 className="mb-8 text-4xl font-extrabold tracking-tight">Una plataforma <Resaltado>en lugar de seis</Resaltado></h2>
                    <div className="grid grid-cols-2 gap-3">
                        {reemplaza.map((r) => (
                            <div key={r} className="flex items-center gap-2 rounded-xl border border-surface-border bg-background-dark/60 px-4 py-3 text-[14px] text-gray-400">
                                <span className="material-symbols-outlined text-[18px] text-gray-600">close</span><span className="line-through decoration-primary/70">{r}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 flex items-center gap-3 rounded-xl border border-primary/50 bg-primary/10 px-4 py-4">
                        <span className="material-symbols-outlined text-primary-light">check_circle</span>
                        <p className="text-[15px] font-semibold">Todo en una sola plataforma, con tu marca y un único soporte.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

/** Cómo arrancamos: 5 pasos. */
export function SeccionArranque() {
    return (
        <section className="border-t border-surface-border px-6 py-24 md:px-10">
            <div className="mx-auto max-w-7xl">
                <h2 className="mb-12 text-4xl font-extrabold tracking-tight">Así te <Resaltado>ponemos en marcha</Resaltado></h2>
                <ol className="grid gap-4 md:grid-cols-5">
                    {pasosArranque.map((p, i) => (
                        <li key={p.title} className="relative rounded-2xl border border-surface-border bg-surface-dark/50 p-5">
                            <span className="text-4xl font-extrabold text-primary/30">{String(i + 1).padStart(2, '0')}</span>
                            <span className="material-symbols-outlined mt-2 block text-primary-light">{p.icon}</span>
                            <h3 className="mt-2 font-bold">{p.title}</h3>
                            <p className="mt-1 text-[13px] font-light text-gray-400">{p.desc}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

/** Caso de éxito: AS Burger con la plataforma completa en producción. */
export function CasoAsBurger() {
    const cifras = CASO_AS.resultados.length ? CASO_AS.resultados : CASO_AS.destacados;
    return (
        <section id="caso-as-burger" className="relative overflow-hidden border-t border-surface-border px-6 py-24 md:px-10">
            <div className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-[#e6007e]/15 blur-[120px]" />
            <div className="relative mx-auto max-w-7xl">
                <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
                    {/* logo + relato */}
                    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }}>
                        <span className="inline-flex items-center gap-2 rounded-full border border-green-500/40 bg-green-500/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-green-400">
                            <span className="material-symbols-outlined text-[16px]">verified</span>Caso de éxito · {CASO_AS.ciudad}
                        </span>
                        <div className="mt-8 flex items-center gap-6">
                            <div className="relative flex h-36 w-36 shrink-0 items-center justify-center rounded-[2rem] border border-[#e6007e]/30 bg-background-dark shadow-[0_0_60px_-10px_rgba(230,0,126,.5)]">
                                <Image src={CASO_AS.logo} alt={`Logo de ${CASO_AS.nombre}`} width={512} height={512} className="h-28 w-28 object-contain" />
                            </div>
                            <div>
                                <p className="text-3xl font-extrabold">{CASO_AS.nombre}</p>
                                <p className="text-[14px] text-gray-400">{CASO_AS.marca} · {CASO_AS.ciudad}</p>
                                <a href={CASO_AS.web} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-[13px] font-semibold text-primary-light hover:underline">
                                    {CASO_AS.webLabel}<span className="material-symbols-outlined text-[16px]">open_in_new</span>
                                </a>
                            </div>
                        </div>
                        <h2 className="mt-10 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">Ya funciona en <Resaltado>un restaurante real</Resaltado></h2>
                        <p className="mt-4 max-w-xl text-[16px] font-light leading-relaxed text-gray-300">{CASO_AS.resumen}</p>
                        <div className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-surface-border bg-surface-border">
                            {cifras.map((c, i) => (
                                <motion.div key={c.etiqueta} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.12 }} className="bg-background-dark p-5">
                                    <p className="text-3xl font-extrabold text-primary-light md:text-4xl">{c.valor}</p>
                                    <p className="mt-1 text-[12px] font-light leading-snug text-gray-400">{c.etiqueta}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* lo que tiene en producción */}
                    <div className="rounded-[2rem] border border-surface-border bg-surface-dark/60 p-6 md:p-8">
                        <div className="mb-5 flex items-center justify-between">
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400">En producción en {CASO_AS.nombre}</p>
                            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-green-400"><span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />Operando</span>
                        </div>
                        <ul className="grid gap-3 sm:grid-cols-2">
                            {CASO_AS.enProduccion.map((m, i) => (
                                <motion.li key={m.t} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ delay: i * 0.07 }}
                                    className="flex items-start gap-3 rounded-xl border border-surface-border bg-background-dark/60 p-4">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary-light"><span className="material-symbols-outlined text-[20px]">{m.icon}</span></span>
                                    <div className="min-w-0">
                                        <p className="flex items-center gap-1.5 text-[14px] font-bold">{m.t}<span className="material-symbols-outlined text-[16px] text-green-400">check_circle</span></p>
                                        <p className="text-[12px] text-gray-400">{m.d}</p>
                                    </div>
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

type Captura = (typeof CASO_AS.capturas)[number];

/** Marco de dispositivo para cada captura. */
function Dispositivo({ c }: { c: Captura }) {
    const img = <Image src={c.src} alt={`${c.titulo} de ${CASO_AS.nombre} (captura real)`} width={c.w} height={c.h} className="h-full w-full object-cover object-top" sizes="(min-width: 1024px) 640px, 90vw" loading="eager" />;
    if (c.dispositivo === 'portatil') {
        return (
            <div className="w-full max-w-[640px]">
                <div className="rounded-t-2xl border border-gray-700 bg-[#0d0d0f] p-2.5 pb-3 shadow-2xl">
                    <div className="mx-auto mb-1.5 h-1.5 w-1.5 rounded-full bg-gray-700" />
                    <div className="aspect-[16/10] overflow-hidden rounded-md bg-black">{img}</div>
                </div>
                <div className="relative mx-[-6%] h-4 rounded-b-2xl bg-gradient-to-b from-gray-500 to-gray-700">
                    <div className="absolute left-1/2 top-0 h-1.5 w-24 -translate-x-1/2 rounded-b-lg bg-gray-800" />
                </div>
            </div>
        );
    }
    if (c.dispositivo === 'movil') {
        return (
            <div className="relative h-full max-h-[500px] w-auto rounded-[2.6rem] border-[10px] border-[#0d0d0f] bg-black shadow-2xl ring-1 ring-gray-700" style={{ aspectRatio: '600/1299' }}>
                <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-[#0d0d0f]" />
                <div className="h-full overflow-hidden rounded-[2rem]">{img}</div>
            </div>
        );
    }
    return (
        <div className="flex h-full max-h-[520px] flex-col items-center">
            <div className="relative min-h-0 flex-1 rounded-2xl border-[12px] border-[#1a1a1d] bg-black shadow-2xl ring-1 ring-gray-700" style={{ aspectRatio: '700/1250' }}>
                <div className="h-full overflow-hidden rounded-md">{img}</div>
                <div className="absolute -bottom-[12px] left-1/2 h-[12px] w-10 -translate-x-1/2 rounded-t bg-gray-600" />
            </div>
            <div className="h-10 w-5 bg-gradient-to-r from-gray-600 via-gray-500 to-gray-700" />
            <div className="h-3 w-36 rounded-[50%] bg-gradient-to-r from-gray-700 via-gray-500 to-gray-700" />
        </div>
    );
}

/** Capturas reales de la plataforma en AS Burger, con autoplay hasta que la persona elige. */
export function GaleriaAsBurger() {
    const caps = CASO_AS.capturas;
    const [i, setI] = useState(0);
    const [auto, setAuto] = useState(true);
    const ref = useRef<HTMLDivElement>(null);
    const visible = useInView(ref, { amount: 0.4 });
    const reduced = useReducedMotion();
    useEffect(() => {
        if (!auto || !visible || reduced) return;
        const t = setInterval(() => setI((v) => (v + 1) % caps.length), 4500);
        return () => clearInterval(t);
    }, [auto, visible, reduced, caps.length]);
    const c = caps[i];
    return (
        <section id="capturas-as-burger" className="border-t border-surface-border px-6 py-24 md:px-10">
            <div ref={ref} className="mx-auto max-w-7xl">
                <div className="mb-12 max-w-3xl">
                    <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">Así se ve <Resaltado>en AS Burger</Resaltado></h2>
                    <p className="mt-4 text-[15px] font-light leading-relaxed text-gray-400">Capturas reales de su web y su kiosco en producción. Tu restaurante tendrá lo mismo, con tu marca, tus colores y tu carta.</p>
                </div>
                <div className="grid items-center gap-10 lg:grid-cols-[360px_1fr]">
                    <ul className="flex flex-col gap-2" role="tablist">
                        {caps.map((x, k) => (
                            <li key={x.id}>
                                <button type="button" role="tab" aria-selected={k === i} onClick={() => { setI(k); setAuto(false); }}
                                    className={`relative w-full overflow-hidden rounded-xl border p-4 text-left transition-colors ${k === i ? 'border-primary/60 bg-primary/10' : 'border-surface-border bg-surface-dark/40 hover:border-primary/30'}`}>
                                    <div className="flex items-start gap-3">
                                        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${k === i ? 'bg-primary text-white' : 'bg-surface-dark text-gray-400'}`}><span className="material-symbols-outlined text-[20px]">{x.icon}</span></span>
                                        <div>
                                            <p className={`text-[15px] font-bold ${k === i ? 'text-white' : 'text-gray-300'}`}>{x.titulo}</p>
                                            <p className="mt-0.5 text-[12px] leading-snug text-gray-400">{x.desc}</p>
                                        </div>
                                    </div>
                                    {k === i && auto && visible && !reduced && (
                                        <motion.span key={`p${i}`} className="absolute bottom-0 left-0 h-0.5 bg-primary" initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 4.5, ease: 'linear' }} />
                                    )}
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div className="relative">
                        <div className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[#e6007e]/10 blur-[100px]" />
                        {/* precarga de todas las capturas para que el cambio sea instantáneo */}
                        <div aria-hidden className="hidden">{caps.map((x) => <Image key={x.src} src={x.src} alt="" width={x.w} height={x.h} loading="eager" sizes="(min-width: 1024px) 640px, 90vw" />)}</div>
                        <div className="relative flex h-[440px] items-center justify-center md:h-[540px]">
                            <AnimatePresence mode="wait">
                                <motion.div key={c.id} className="flex h-full w-full items-center justify-center"
                                    initial={reduced ? false : { opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduced ? undefined : { opacity: 0, y: -16, scale: 0.98 }}
                                    transition={{ duration: 0.45, ease: 'easeOut' }}>
                                    <Dispositivo c={c} />
                                </motion.div>
                            </AnimatePresence>
                        </div>
                        <AnimatePresence mode="wait">
                            <motion.p key={c.fuente} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4 flex items-center justify-center gap-2 text-[12px] text-gray-500">
                                <span className="h-1.5 w-1.5 rounded-full bg-green-400" />Captura real · {c.fuente}
                            </motion.p>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
