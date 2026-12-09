// Líneas del menú «¿Cómo te ayudamos?»: una sola lista para el menú, la
// portada y el sitemap.
//
// Origen: reunión de seguimiento del 2026-12-04 (Estrategia 2027). Cada
// persona presentó su propuesta: (I) la línea del menú, (II) la descripción y
// (III) la animación. Se añade una línea por idea entregada, en su propio commit.
//
// estudia-en-espana y restaurantes tienen página propia; el resto usa la
// plantilla de [linea]/page.tsx o incrusta la pieza autónoma que entregó su
// responsable (public/ayudamos/<slug>/).

export type Paso = { titulo: string; texto: string };

export type Linea = {
    slug: string;
    icon: string;
    /** Texto del menú desplegable. */
    menu: { es: string; en: string; pt: string };
    /** Antetítulo de la tarjeta (opcional: la línea de Lina no lo tiene). */
    kicker?: string;
    /** Título de la tarjeta y de la página. */
    title: string;
    /** Pregunta gancho con la que abre la página. */
    pregunta?: string;
    desc: string;
    tags: string[];
    /** Solo si la línea usa la plantilla genérica. */
    detalle?: {
        pasos: Paso[];
        paraQuien: string[];
        notas?: { titulo: string; texto: string }[];
        bloques?: { titulo: string; items: Paso[] };
        cta: string;
    };
    /** Animación HTML autónoma de public/ayudamos/ que ocupa el lugar del video. */
    animacion?: { src: string; tipo: 'gemelo' | 'pagina' };
    /** La página entera es una pieza HTML autónoma (sin plantilla). */
    paginaCompleta?: string;
    /** Video entregado por el responsable (MP4 + póster en public/ayudamos/), debajo de su página. */
    video?: { src: string; poster: string };
    /** Quién presentó la propuesta (no se muestra en la web). */
    responsable: string;
};

export const LINEAS: Linea[] = [
    {
        slug: 'estudia-en-espana',
        icon: 'school',
        menu: { es: 'Estudia y reside en España', en: 'Study & live in Spain', pt: 'Estude e resida na Espanha' },
        kicker: 'PRO CORP Europa 2027',
        title: 'Estudia y reside en España',
        desc: 'Formación académica, residencia no lucrativa y planificación de la nacionalidad española para estudiantes, profesionales y familias latinoamericanas.',
        tags: ['Residencia no lucrativa', 'Universidades', 'Nacionalidad en 2 años*'],
        responsable: 'Luz Garzón',
    },
    {
        slug: 'restaurantes',
        icon: 'restaurant',
        menu: { es: 'Plataforma de restauración', en: 'Restaurant platform', pt: 'Plataforma de restauração' },
        kicker: 'PRO CORP Restauración',
        title: 'Plataforma de restauración todo en uno',
        desc: 'Kiosco, TPV, cocina en tiempo real, web y app con tu marca, delivery, fidelización y KPIs. Sin desarrollos a medida y sin el 30 % de comisión por pedido.',
        tags: ['Kiosco y TPV', 'App iOS y Android', 'KPIs'],
        responsable: 'Daniel Olano',
    },
    {
        slug: 'cockpit-de-gestion',
        icon: 'speed',
        // Sin «IA» en el título (pedido de Luis en Estrategia 2027: no quemar el
        // término); «agéntico», como él propuso. La URL se mantiene.
        menu: { es: 'Cockpit agéntico de gestión', en: 'Agentic management cockpit', pt: 'Cockpit agêntico de gestão' },
        kicker: 'Todo el negocio en una sola pantalla',
        title: 'Cockpit agéntico de gestión',
        desc: 'Unimos en un solo lugar las ventas, la caja, la contabilidad y la publicidad. Cada mañana llega el cierre del día; un agente señala lo que no cuadra y propone qué hacer. Revisamos los resultados con su equipo, y la decisión sigue siendo del dueño.',
        tags: ['Tienda física y online', 'Margen real', 'Asistente por voz'],
        animacion: { src: '/ayudamos/cockpit/index.html?embebido', tipo: 'gemelo' },
        detalle: {
            pasos: [
                { titulo: 'Cada mañana', texto: 'El cierre del día anterior en el móvil, cada mañana a las 7:00.' },
                { titulo: 'Margen real', texto: 'Ventas, margen real y retorno de cada campaña, cruzado con lo que de verdad se vendió.' },
                { titulo: 'Avisos', texto: 'Cuando algo no cuadra: caja frente a contabilidad, cobros pendientes, campañas sin retorno.' },
                { titulo: 'Asistente por voz', texto: 'Se le pregunta por voz y responde con cifras y gráficos.' },
            ],
            paraQuien: [
                'Pymes de comercio y restauración que venden en tienda física y online.',
                'Negocios que hoy deciden con datos de hace días.',
            ],
            notas: [
                {
                    titulo: 'Cómo trabajamos juntos',
                    texto: 'No entregamos un panel y nos vamos. Conectamos las fuentes con su equipo, revisamos con usted los primeros cierres y ajustamos los avisos hasta que el cockpit forma parte de su día a día. Su resultado es nuestro resultado.',
                },
                {
                    titulo: 'Ya lo hacemos',
                    texto: 'Es lo que construimos para una línea de negocio propia de venta de carne, con tienda online, balanza, contabilidad y campañas en Meta.',
                },
            ],
            cta: 'Habla con un ingeniero de negocios',
        },
        responsable: 'Christian Daza',
    },
    {
        slug: 'auditoria-agentica',
        icon: 'fact_check',
        // Textos literales de la entrega de Lina (correo del 2026-12-07): no reescribir.
        menu: { es: 'Auditoría Agéntica', en: 'Auditoría Agéntica', pt: 'Auditoría Agéntica' },
        title: 'Auditoría Agéntica',
        desc: 'Utilizamos agentes de inteligencia artificial autónomos que planifican, consultan sistemas y ejecutan procedimientos de revisión y control de forma continua, con supervisión humana en puntos clave.',
        tags: [],
        paginaCompleta: '/ayudamos/lina/index.html?embebido#auditoria-agentica',
        responsable: 'Lina Díaz',
    },
    {
        slug: 'conexion-comercial',
        icon: 'public',
        // Textos literales de la entrega de Andrea (zip por Slack del 2026-12-09): no reescribir.
        menu: { es: 'Conexión comercial B2B', en: 'Conexión comercial B2B', pt: 'Conexión comercial B2B' },
        title: 'Conexión comercial B2B',
        desc: 'Identificamos oportunidades comerciales y conectamos empresas con potenciales compradores en nuevos mercados.',
        tags: [],
        paginaCompleta: '/ayudamos/andrea/index.html',
        responsable: 'Andrea Celis',
    },
    {
        slug: 'gestion-empresarial',
        icon: 'business_center',
        // Entrega de Humberto por correo (2026-12-09): título, su página HTML y su
        // video. Textos literales: no reescribir.
        menu: { es: 'Gestión Empresarial', en: 'Gestión Empresarial', pt: 'Gestión Empresarial' },
        title: 'Gestión Empresarial',
        desc: '',
        tags: [],
        paginaCompleta: '/ayudamos/humberto/index.html?embebido',
        video: { src: '/ayudamos/humberto/gestion-empresarial.mp4', poster: '/ayudamos/humberto/gestion-empresarial.jpg' },
        responsable: 'Humberto Calderón',
    },
    {
        slug: 'ia-para-todos',
        icon: 'cast_for_education',
        // Entrega de Ángela por correo («PROPUESTA», 2026-12-09): su video
        // animado de capacitación. Textos literales: no reescribir.
        menu: { es: 'IA para todos', en: 'IA para todos', pt: 'IA para todos' },
        title: 'IA para todos',
        desc: 'Aprende a usar herramientas de IA en tu trabajo y en tu vida diaria',
        tags: [],
        paginaCompleta: '/ayudamos/angela/index.html',
        responsable: 'Ángela María Losada',
    },
];

export const lineaPorSlug = (slug: string) => LINEAS.find((l) => l.slug === slug);

/** Líneas que se pintan con la plantilla de [linea] (las demás tienen página propia). */
export const LINEAS_PLANTILLA = LINEAS.filter((l) => l.detalle || l.paginaCompleta);
