// «Compra y descarga de automatizaciones», en el menú Soluciones. Es la pieza
// autónoma de Lina Díaz (public/ayudamos/lina/): portada con la animación de
// facturas, catálogo, pago simulado y agenda de solución personalizada. La
// agenda está en modo de prueba (sin BACKEND_URL no envía nada).

import Incrustado from '@/components/ayudamos/Incrustado';

export default function Automatizaciones() {
    return (
        <main className="relative flex min-h-screen flex-col bg-background-dark text-white">
            <Incrustado src="/ayudamos/lina/index.html?embebido#compra-y-descarga" titulo="Compra y descarga de automatizaciones" alturaInicial={1400} />
        </main>
    );
}
