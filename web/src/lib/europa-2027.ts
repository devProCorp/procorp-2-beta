// Contenido de «PRO CORP Europa 2027 – Estudia en España» (residencia no
// lucrativa + formación académica + planificación de nacionalidad).
// Fuente: Proyecto_Pro_Corp_Europa_2027_Residencia_No_Lucrativa.docx.
// Lo usa /como-te-ayudamos/estudia-en-espana (texto legal sin promesas de resultado).

export const WHATSAPP_EUROPA = 'https://wa.me/573115163806?text=' +
    encodeURIComponent('Hola, quiero evaluar mi perfil para estudiar y residir en España (residencia no lucrativa).');

export const hero = {
    kicker: 'PRO CORP Europa 2027',
    title: 'Estudia en España, reside legalmente',
    highlight: 'y construye tu camino hacia la nacionalidad',
    desc: 'Planificación académica y acompañamiento migratorio responsable para estudiantes, profesionales y familias latinoamericanas que quieren formarse en España a través de una residencia no lucrativa.',
    valor: 'No ofrecemos solamente una opción para estudiar en España. Ofrecemos planificación académica y acompañamiento migratorio responsable para construir un proyecto de vida en España.',
};

export const pilares = [
    { icon: 'school', title: 'Formación académica', desc: 'Carrera, máster, especialización o idiomas en una institución adecuada a tu perfil.' },
    { icon: 'verified_user', title: 'Residencia legal', desc: 'Autorización de residencia temporal no lucrativa, cuando tu perfil cumple los requisitos.' },
    { icon: 'flag', title: 'Nacionalidad española', desc: 'Planificación del plazo de dos años de residencia legal y continuada para colombianos.' },
];

export const perfiles = [
    { id: 'carrera', icon: 'school', title: 'Jóvenes que quieren estudiar una carrera universitaria en España' },
    { id: 'master', icon: 'workspace_premium', title: 'Profesionales que desean un máster o especialización' },
    { id: 'idiomas', icon: 'translate', title: 'Estudiantes de formación académica o idiomas' },
    { id: 'recursos', icon: 'account_balance', title: 'Personas con recursos propios o respaldo familiar suficiente' },
    { id: 'familia', icon: 'family_restroom', title: 'Familias que se trasladan y planifican la formación de sus hijos' },
    { id: 'notrabajo', icon: 'work_off', title: 'Personas que no necesitan trabajar en España durante la autorización' },
];

export type Etapa = { n: string; title: string; lugar: string; icon: string; pasos: string[] };

export const etapas: Etapa[] = [
    {
        n: '01', title: 'Preparación', lugar: 'Desde Colombia', icon: 'travel_explore',
        pasos: [
            'Evaluación inicial del perfil personal, familiar, académico y económico.',
            'Identificación del programa académico y la institución adecuados.',
            'Documentación académica y gestión de admisión o matrícula.',
            'Acreditación de los medios económicos exigidos.',
            'Seguro médico que cumpla los requisitos aplicables.',
            'Certificados y documentos exigidos por el Consulado de España.',
            'Solicitud del visado de residencia no lucrativa.',
        ],
    },
    {
        n: '02', title: 'Llegada y establecimiento', lugar: 'En España', icon: 'flight_land',
        pasos: [
            'Viaje a España una vez concedido el visado.',
            'Trámites de residencia y Tarjeta de Identidad de Extranjero (TIE).',
            'Domicilio y empadronamiento, cuando proceda.',
            'Inicio de estudios compatibles con las condiciones de la autorización.',
            'Control de obligaciones, cambios comunicables y ausencias del territorio.',
        ],
    },
    {
        n: '03', title: 'Planificación de nacionalidad', lugar: 'A partir de 2 años', icon: 'flag',
        pasos: [
            'Los colombianos pueden solicitar la nacionalidad por residencia tras, como regla general, dos años de residencia legal y continuada.',
            'A diferencia de la estancia por estudios, la residencia no lucrativa válida sí puede computar para ese plazo.',
            'La nacionalidad no es automática: hay que solicitarla y acreditar buena conducta cívica e integración.',
        ],
    },
];

export type Paquete = { id: string; n: string; title: string; tagline: string; incluye: string[]; destacado?: boolean };

export const paquetes: Paquete[] = [
    {
        id: 'estudia', n: 'Paquete 1', title: 'Estudia en España', tagline: 'Tu plan académico, de la elección a la admisión.',
        incluye: ['Orientación académica', 'Selección de institución y programa', 'Acompañamiento en admisión', 'Preparación documental académica'],
    },
    {
        id: 'reside', n: 'Paquete 2', title: 'Estudia y reside en España', tagline: 'Formación + residencia no lucrativa.', destacado: true,
        incluye: ['Todo el Paquete 1', 'Evaluación de viabilidad de residencia no lucrativa', 'Organización documental y acompañamiento en la solicitud', 'Orientación para establecerte en España'],
    },
    {
        id: 'integral', n: 'Paquete 3', title: 'Proyecto integral', tagline: 'Estudia, reside y planifica tu nacionalidad.',
        incluye: ['Servicios académicos y de residencia', 'Seguimiento de vigencia y obligaciones de residencia', 'Planificación del plazo de nacionalidad', 'Acompañamiento para la futura solicitud, cuando se cumplan los requisitos'],
    },
];

export const serviciosCorto = [
    { icon: 'troubleshoot', title: 'Diagnóstico migratorio', desc: 'Evaluación preliminar de la viabilidad del perfil.' },
    { icon: 'menu_book', title: 'Orientación académica', desc: 'Identificación de estudios y programas adecuados.' },
    { icon: 'account_balance', title: 'Selección de instituciones', desc: 'Búsqueda y comparación de universidades y centros.' },
    { icon: 'how_to_reg', title: 'Gestión de admisión', desc: 'Acompañamiento en el proceso de admisión o matrícula.' },
    { icon: 'savings', title: 'Evaluación económica', desc: 'Revisión preliminar de medios económicos y respaldo familiar.' },
    { icon: 'folder_open', title: 'Acompañamiento documental', desc: 'Organización de documentos y requisitos para la solicitud.' },
    { icon: 'luggage', title: 'Preparación del traslado', desc: 'Orientación sobre seguro, alojamiento y llegada a España.' },
];

export const serviciosMedio = [
    'Seguimiento de la vigencia de la residencia y preparación de renovaciones.',
    'Control de fechas, ausencias y obligaciones administrativas.',
    'Orientación académica durante la estancia.',
    'Planificación de la futura solicitud de nacionalidad.',
    'Orientación sobre pruebas o requisitos de integración, cuando sean exigibles.',
    'Seguimiento del expediente de nacionalidad, si contratas ese servicio.',
];

export const requisitos = [
    { icon: 'payments', title: 'Medios económicos', desc: 'Referencia general: 400 % del IPREM para el solicitante principal y 100 % adicional por cada familiar a cargo, según las reglas vigentes.' },
    { icon: 'health_and_safety', title: 'Seguro médico', desc: 'Un seguro de salud adecuado que cumpla los requisitos aplicables.' },
    { icon: 'description', title: 'Documentación', desc: 'Certificados y condiciones documentales y personales previstas en la normativa y por el consulado.' },
    { icon: 'work_off', title: 'Sin actividad laboral', desc: 'La residencia no lucrativa no autoriza a trabajar ni a ejercer actividades profesionales.' },
];

export const comparativa = [
    { aspecto: 'Tipo de autorización', estudios: 'Estancia por estudios', nolucrativa: 'Residencia temporal' },
    { aspecto: 'Computa para la nacionalidad', estudios: 'No', nolucrativa: 'Sí, si es legal, efectiva y continuada' },
    { aspecto: 'Medios económicos', estudios: 'Según estancia', nolucrativa: '400 % IPREM + 100 % por familiar' },
    { aspecto: 'Permite trabajar', estudios: 'Con limitaciones', nolucrativa: 'No' },
    { aspecto: 'Estudios', estudios: 'Requisito central', nolucrativa: 'Compatibles según el programa' },
];

export const faqs = [
    { q: '¿Puedo estudiar con una residencia no lucrativa?', a: 'Sí puede ser compatible con determinadas actividades formativas, pero la autorización es de residencia, no de estancia por estudios. Antes de iniciar verificamos que el programa concreto sea compatible con las condiciones de la autorización.' },
    { q: '¿Cuánto tiempo necesito para pedir la nacionalidad española?', a: 'Para ciudadanos colombianos, por ser nacionales de un país iberoamericano, la regla general es de dos años de residencia legal y continuada inmediatamente anteriores a la solicitud, además de los demás requisitos legales.' },
    { q: '¿La nacionalidad se obtiene automáticamente a los dos años?', a: 'No. Hay que presentar la solicitud y acreditar buena conducta cívica, suficiente grado de integración y los demás requisitos. La decisión corresponde exclusivamente a las autoridades competentes.' },
    { q: '¿Puedo trabajar mientras estudio?', a: 'No. La residencia no lucrativa no habilita para realizar actividades laborales ni profesionales. Por eso exige acreditar medios económicos propios o respaldo familiar suficiente.' },
    { q: '¿Puedo incluir a mi familia?', a: 'Se exige un 100 % adicional del IPREM por cada familiar a cargo. No debe asumirse que cualquier hijo adulto se incluye automáticamente: cada caso se analiza conforme a la normativa.' },
    { q: '¿Qué pasa si mi perfil no cumple los requisitos?', a: 'Te lo decimos con claridad y te orientamos sobre otras vías legales que puedan ajustarse a tu situación.' },
];

export const aviso = 'La concesión de visados, residencias, admisiones y nacionalidad depende exclusivamente de las autoridades competentes; PRO CORP no garantiza resultados. Cada perfil se evalúa individualmente con la normativa, los importes y las instrucciones consulares vigentes. Esta información es orientativa y no sustituye el estudio jurídico individual.';
