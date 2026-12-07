'use client';

import Link from 'next/link';
import { useState } from 'react';
import { aviso, faqs, WHATSAPP_EUROPA } from '@/lib/europa-2027';

export function Kicker({ children }: { children: React.ReactNode }) {
    return (
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-primary-light">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-light" />
            {children}
        </span>
    );
}

export function Resaltado({ children }: { children: React.ReactNode }) {
    return (
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-white drop-shadow-[0_0_20px_rgba(206,16,38,0.3)]">
            {children}
        </span>
    );
}

export function BotonesCta({ className = '' }: { className?: string }) {
    return (
        <div className={`flex flex-wrap gap-4 ${className}`}>
            <a
                href={WHATSAPP_EUROPA}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-primary-light/30 bg-primary px-6 text-[12px] font-bold uppercase tracking-[0.2em] text-white transition-all hover:bg-primary-light glow-primary glow-primary-hover"
            >
                <span className="material-symbols-outlined text-[20px]">chat</span>
                Evaluar mi perfil
            </a>
            <Link
                href="/contact"
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-surface-border px-6 text-[12px] font-bold uppercase tracking-[0.2em] text-gray-300 transition-all hover:border-primary/50 hover:bg-surface-dark hover:text-white"
            >
                Agendar asesoría
                <span className="material-symbols-outlined text-[18px]">arrow_right_alt</span>
            </Link>
        </div>
    );
}

export function AvisoLegal() {
    return (
        <section className="px-6 pb-20 md:px-10">
            <div className="mx-auto flex max-w-7xl gap-4 rounded-2xl border border-surface-border bg-surface-dark/60 p-6 text-[13px] font-light leading-relaxed text-gray-400">
                <span className="material-symbols-outlined shrink-0 text-gray-500">info</span>
                <p>{aviso}</p>
            </div>
        </section>
    );
}

export function Faq() {
    const [abierta, setAbierta] = useState<number | null>(0);
    return (
        <div className="divide-y divide-surface-border rounded-2xl border border-surface-border bg-surface-dark/40">
            {faqs.map((f, i) => {
                const open = abierta === i;
                return (
                    <div key={f.q}>
                        <button
                            type="button"
                            aria-expanded={open}
                            onClick={() => setAbierta(open ? null : i)}
                            className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-[15px] font-semibold text-white transition-colors hover:text-primary-light"
                        >
                            {f.q}
                            <span className={`material-symbols-outlined shrink-0 text-primary-light transition-transform ${open ? 'rotate-45' : ''}`}>add</span>
                        </button>
                        {open && <p className="px-6 pb-6 text-[14px] font-light leading-relaxed text-gray-400">{f.a}</p>}
                    </div>
                );
            })}
        </div>
    );
}

export function CierreCta({ title, desc }: { title: string; desc: string }) {
    return (
        <section className="px-6 py-24 md:px-10">
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-primary/30 bg-gradient-to-br from-primary/20 via-surface-dark to-background-dark p-10 md:p-16">
                <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/30 blur-[100px]" />
                <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">{title}</h2>
                        <p className="mt-4 text-[16px] font-light leading-relaxed text-gray-300">{desc}</p>
                    </div>
                    <BotonesCta />
                </div>
            </div>
        </section>
    );
}
