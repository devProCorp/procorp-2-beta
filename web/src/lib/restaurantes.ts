// Contenido de la línea «PRO CORP Restaurantes»: la plataforma Kitchen Bridge
// ofrecida como servicio (no como desarrollo a medida) a restaurantes, dark
// kitchens y pequeñas cadenas en España.
// Fuente: «Ideas de negocio PRO CORP.docx» (Idea 1) y el repositorio kitchen-bridge.
// Lo usa /como-te-ayudamos/restaurantes.

export const WHATSAPP_RESTAURANTES = 'https://wa.me/573115163806?text=' +
    encodeURIComponent('Hola, tengo un restaurante y quiero conocer la plataforma de PRO CORP (kiosco, TPV, cocina, app y KPIs).');

// ── PRECIOS ────────────────────────────────────────────────────────────────
// Pendientes de definir por PRO CORP. Mientras sean `null`, la web muestra
// «A medida» y no publica cifras. Importes en euros, sin IVA.
export const PRECIOS = {
    instalacion: null as number | null, // pago único de puesta en marcha
    mensualidadDesde: null as number | null, // mensualidad base (núcleo)
    porcentajePedido: null as number | null, // % por pedido online (modelo B)
};
// Referencia del documento: las plataformas de delivery «suelen rondar el 30 %».
export const COMISION_PLATAFORMAS = 30;

export const hero = {
    kicker: 'PRO CORP · Plataforma de restauración',
    title: 'La plataforma de restauración todo en uno,',
    highlight: 'con tu marca',
    desc: 'Kiosco de autopedido, TPV, cocina en tiempo real, web y app propias en App Store y Google Play, delivery, fidelización y KPIs. Un solo sistema listo para usar, sin desarrollos a medida y sin pagar comisiones del 30 % por cada pedido.',
};

export type Modulo = { id: string; nombre: string; icon: string; desc: string; detalle: string[]; grupo: 'venta' | 'operacion' | 'marketing' | 'datos'; nucleo?: boolean };

export const modulos: Modulo[] = [
    { id: 'tpv', nombre: 'TPV / Caja', icon: 'point_of_sale', grupo: 'operacion', nucleo: true, desc: 'Cobros, cierre de caja, pago dividido e impresión de comandas.', detalle: ['Cierre de caja', 'Pago dividido', 'Impresora y cajón', 'Catálogo y alérgenos'] },
    { id: 'kds', nombre: 'Cocina interactiva', icon: 'soup_kitchen', grupo: 'operacion', nucleo: true, desc: 'Pantalla de cocina por estaciones, en tiempo real, con todos los canales juntos.', detalle: ['Estaciones de cocina', 'Tiempos por pedido', 'Pedidos de todos los canales', 'Avisos de listo'] },
    { id: 'kiosco', nombre: 'Kiosco de autopedido', icon: 'touch_app', grupo: 'venta', desc: 'El cliente pide y paga solo en el local. Menos colas, ticket medio más alto.', detalle: ['Carta visual', 'Combos y extras', 'Pago en caja o datáfono', 'Número de recogida'] },
    { id: 'web', nombre: 'Web / PWA de pedidos', icon: 'language', grupo: 'venta', desc: 'Tu propia web de pedidos: recogida y a domicilio, sin comisiones de terceros.', detalle: ['Delivery y recogida', 'Pedidos programados', 'Seguimiento del pedido', 'Pago Redsys'] },
    { id: 'app', nombre: 'App iOS y Android', icon: 'smartphone', grupo: 'venta', desc: 'Tu app con tu marca publicada en App Store y Google Play.', detalle: ['Publicada con tu marca', 'Notificaciones push', 'Puntos y QR', 'Repetir pedido'] },
    { id: 'delivery', nombre: 'Delivery integrado', icon: 'two_wheeler', grupo: 'venta', desc: 'Repartidores bajo demanda con Uber Direct y pedidos de Uber Eats en la misma cocina.', detalle: ['Uber Direct', 'Uber Eats en el KDS', 'Radio y tarifas', 'Seguimiento del rider'] },
    { id: 'fidelizacion', nombre: 'Fidelización', icon: 'loyalty', grupo: 'marketing', desc: 'Puntos con QR, cupones de bienvenida y campañas con descuentos reales.', detalle: ['Puntos con QR', 'Cupón de bienvenida', 'Campañas', 'Clientes recurrentes'] },
    { id: 'inventario', nombre: 'Inventario y escandallos', icon: 'inventory_2', grupo: 'operacion', desc: 'Recetas, márgenes y mermas para saber cuánto ganas en cada plato.', detalle: ['Recetas', 'Márgenes por plato', 'Mermas', 'Stock'] },
    { id: 'kpis', nombre: 'KPIs y dashboard', icon: 'monitoring', grupo: 'datos', desc: 'Ventas, ticket medio, productos y personal en un panel, con API de KPIs.', detalle: ['Dashboard de métricas', 'API de KPIs', 'Informes de caja', 'Roles y permisos'] },
];

export const canales = [
    { id: 'app', nombre: 'App', icon: 'smartphone' },
    { id: 'web', nombre: 'Web', icon: 'language' },
    { id: 'kiosco', nombre: 'Kiosco', icon: 'touch_app' },
    { id: 'tpv', nombre: 'Caja', icon: 'point_of_sale' },
    { id: 'ubereats', nombre: 'Uber Eats', icon: 'delivery_dining' },
];

export const paraQuien = [
    { icon: 'restaurant', title: 'Restaurantes', desc: 'Que quieren vender directo y ordenar sala, barra y cocina.' },
    { icon: 'storefront', title: 'Dark kitchens', desc: 'Con varias marcas y todo el volumen en delivery.' },
    { icon: 'store', title: 'Pequeñas cadenas', desc: 'Con varios locales que necesitan datos comparables.' },
];

export const reemplaza = ['TPV', 'Web de pedidos', 'KDS', 'Programa de fidelización', 'Hojas de inventario', 'Informes a mano'];

export const pasosArranque = [
    { icon: 'call', title: 'Diagnóstico', desc: 'Vemos tu operación, canales y volumen.' },
    { icon: 'palette', title: 'Tu marca', desc: 'Carta, colores, logo, web y app con tu imagen.' },
    { icon: 'settings_suggest', title: 'Puesta en marcha', desc: 'Instalamos kiosco, TPV, impresoras y cocina.' },
    { icon: 'school', title: 'Formación', desc: 'Tu equipo aprende caja, cocina y administración.' },
    { icon: 'rocket_launch', title: 'A vender', desc: 'Publicamos la app y empiezas a recibir pedidos.' },
];

export const modelosCobro = [
    {
        id: 'fijo', nombre: 'Instalación + mensualidad', icon: 'calendar_month', tagline: 'Costes fijos y previsibles.',
        puntos: ['Pago único de puesta en marcha: tu marca, tu carta y tu app', 'Mensualidad según los módulos que actives', 'Ideal si ya vendes con volumen estable'],
    },
    {
        id: 'porcentaje', nombre: 'Porcentaje por pedido', icon: 'percent', tagline: 'Solo pagas si vendes.',
        puntos: ['Un % por cada pedido online que pase por la plataforma', 'Muy por debajo de la comisión de las plataformas de delivery', 'Ideal para arrancar: el coste crece con tus ventas'],
    },
];

export const faqs = [
    { q: '¿Es un desarrollo a medida?', a: 'No. Es una plataforma ya en producción que configuramos con tu marca, tu carta y tus módulos. Por eso arranca rápido y con coste conocido.' },
    { q: '¿Tengo que dejar Uber Eats o Glovo?', a: 'No hace falta. Los pedidos de Uber Eats entran en la misma cocina, y tu web y tu app te permiten llevar a tus clientes a pedir directo, sin la comisión de la plataforma.' },
    { q: '¿Qué pago: mensualidad o porcentaje?', a: 'Tú eliges. Instalación + mensualidad por módulos, o un porcentaje por pedido online. Lo validamos contigo según tu volumen.' },
    { q: '¿La app sale con mi marca?', a: 'Sí. Se publica en App Store y Google Play con tu nombre, tu logo y tu carta.' },
    { q: '¿Cumple la normativa española?', a: 'La plataforma incluye textos legales, consentimiento de cookies, alérgenos por producto e información precontractual. La revisión fiscal y de tu caso concreto se hace con tu asesoría.' },
    { q: '¿Puedo ver un caso real?', a: 'Sí: AS Burger (El As de las Burgers, Madrid) opera con la plataforma completa. Te hacemos una demostración en vivo.' },
];

export const aviso = 'Ahorros y comparativas orientativos, calculados sobre una comisión de referencia del 30 % de las plataformas de delivery; tus cifras reales dependen de tu contrato y tu volumen. Precios, módulos y condiciones se confirman en una propuesta por escrito. Pagos con Redsys y reparto con Uber Direct/Uber Eats sujetos a las condiciones de cada proveedor.';


// Caso de éxito: AS Burger (El As de las Burgers, Madrid), primer restaurante
// que opera con la plataforma completa (ecosistema kitchen-bridge).
// `resultados`: SOLO cifras reales y aprobadas por el cliente. Mientras esté
// vacío, la sección muestra lo que tiene en producción (hechos verificables).
export const CASO_AS = {
    nombre: 'AS Burger',
    marca: 'El As de las Burgers',
    ciudad: 'Madrid',
    logo: '/clientes/as-burger.png',
    web: 'https://www.elasdelasburgers.com/',
    webLabel: 'elasdelasburgers.com',
    resumen: 'Pasó de depender de las plataformas de delivery a vender con su propia web, su app y un kiosco en el local, con todos los pedidos entrando a una sola cocina.',
    enProduccion: [
        { icon: 'language', t: 'Web de pedidos propia', d: 'elasdelasburgers.com' },
        { icon: 'smartphone', t: 'App «AS Burger»', d: 'iOS y Android, con su marca' },
        { icon: 'touch_app', t: 'Kiosco de autopedido', d: 'En el local, con pago integrado' },
        { icon: 'point_of_sale', t: 'TPV / Caja', d: 'Cierre de caja e impresora de comandas' },
        { icon: 'soup_kitchen', t: 'Cocina por estaciones', d: 'Todos los canales en una pantalla' },
        { icon: 'two_wheeler', t: 'Uber Direct y Uber Eats', d: 'Riders bajo demanda y pedidos integrados' },
        { icon: 'loyalty', t: 'Puntos con QR', d: 'Fidelización y cupones' },
        { icon: 'monitoring', t: 'Panel de KPIs', d: 'Ventas por canal y producto' },
    ],
    destacados: [
        { valor: '5', etiqueta: 'canales de venta conectados' },
        { valor: '1', etiqueta: 'cocina para todos los pedidos' },
        { valor: '0 %', etiqueta: 'de comisión en sus pedidos directos' },
    ],
    resultados: [] as { valor: string; etiqueta: string }[],
    // Capturas reales de producción (web y kiosco públicos, sin datos de clientes).
    // Tomadas el 2026-12-03 con Chrome headless; cookies ocultas, no aceptadas.
    capturas: [
        { id: 'web', dispositivo: 'portatil', src: '/clientes/as-burger/web-escritorio.webp', w: 1600, h: 1000, icon: 'language', titulo: 'Web de pedidos', desc: 'Su web con promos, carta y pedido online, sin comisión.', fuente: 'elasdelasburgers.com' },
        { id: 'movil', dispositivo: 'movil', src: '/clientes/as-burger/web-movil.webp', w: 600, h: 1299, icon: 'smartphone', titulo: 'Pedido desde el móvil', desc: 'La misma tienda adaptada al móvil, con cupón de bienvenida.', fuente: 'elasdelasburgers.com' },
        { id: 'kiosco', dispositivo: 'kiosco', src: '/clientes/as-burger/kiosco-inicio.webp', w: 700, h: 1250, icon: 'touch_app', titulo: 'Kiosco en el local', desc: 'Pantalla de bienvenida con su marca, puntos por QR y descarga de la app.', fuente: 'kiosco.elasdelasburgers.com' },
        { id: 'carta', dispositivo: 'kiosco', src: '/clientes/as-burger/kiosco-carta.webp', w: 700, h: 1250, icon: 'restaurant_menu', titulo: 'Carta del kiosco', desc: 'El cliente elige, personaliza y paga solo; el pedido va directo a cocina.', fuente: 'kiosco.elasdelasburgers.com' },
    ],
};
