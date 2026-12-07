// Plataforma de restauración (línea PRO CORP Restauración, Kitchen Bridge como servicio).
// Elegida la propuesta B «Arma tu plataforma»: un local que se equipa módulo a módulo,
// el caso de éxito de AS Burger y los dos modelos de cobro.

import { Kicker, Resaltado } from '@/components/europa/Comunes';
import ConstructorPlataforma from '@/components/restaurantes/animaciones/ConstructorPlataforma';
import VideoHistoria from '@/components/restaurantes/VideoHistoria';
import { BotonesCtaRest, CasoAsBurger, GaleriaAsBurger, CierreRest, FaqRest, ModelosCobro, SeccionArranque, SeccionParaQuien } from '@/components/restaurantes/Comunes';
import { hero, reemplaza } from '@/lib/restaurantes';

export default function PlataformaRestauracion() {
    return (
        <main className="relative flex min-h-screen flex-col bg-background-dark text-white">
            <section className="relative overflow-hidden px-6 py-16 md:px-10 lg:py-24">
                <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
                    <div className="flex flex-col gap-6">
                        <Kicker>{hero.kicker}</Kicker>
                        <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
                            Arma tu plataforma <Resaltado>de restauración</Resaltado>
                        </h1>
                        <p className="max-w-2xl border-l-4 border-primary pl-6 text-lg font-light leading-relaxed text-gray-300">{hero.desc}</p>
                        <BotonesCtaRest />
                    </div>
                    {/* antes / ahora */}
                    <div className="glass-panel relative rounded-[2rem] border border-surface-border/60 p-8">
                        <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-primary/15 blur-[80px]" />
                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400">Antes</p>
                        <div className="mt-3 grid grid-cols-3 gap-2">
                            {reemplaza.map((r, i) => (
                                <div key={r} className="rounded-lg border border-dashed border-gray-600 px-2 py-3 text-center text-[11px] text-gray-500" style={{ transform: `rotate(${(i % 3) - 1}deg)` }}>{r}</div>
                            ))}
                        </div>
                        <div className="my-5 flex items-center gap-3 text-primary-light">
                            <span className="h-px flex-1 bg-primary/40" /><span className="material-symbols-outlined animate-bounce">south</span><span className="h-px flex-1 bg-primary/40" />
                        </div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary-light">Ahora</p>
                        <div className="mt-3 flex items-center gap-4 rounded-xl border border-primary bg-primary/15 p-4">
                            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary"><span className="material-symbols-outlined">hub</span></span>
                            <div><p className="font-bold">Una sola plataforma</p><p className="text-[13px] text-gray-300">con tu marca, un solo soporte y tus datos juntos</p></div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-t border-surface-border px-6 py-24 md:px-10">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-12 text-center">
                        <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">Equipa tu local, <Resaltado>módulo a módulo</Resaltado></h2>
                        <p className="mx-auto mt-4 max-w-2xl text-[15px] font-light text-gray-400">Mira la demo o activa tú los módulos: cada canal que sumas envía sus pedidos a la misma cocina.</p>
                    </div>
                    <ConstructorPlataforma />
                </div>
            </section>

            <VideoHistoria />
            <CasoAsBurger />
            <GaleriaAsBurger />
            <ModelosCobro />
            <SeccionParaQuien />
            <SeccionArranque />
            <FaqRest />
            <CierreRest />
        </main>
    );
}
