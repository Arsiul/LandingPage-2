export const site = {
  brand: 'ConstructorArea',
  brandFull: 'ConstructorArea Ingeniería & Construcción',
  tagline: 'Online. Diseño. Construcción.',
  description:
    'Agencia moderna de construcción e ingeniería industrial. Obras civiles, montaje electromecánico y proyectos energéticos ejecutados con estándar internacional.',
  // Datos de demostración: números no asignados y dominio .example (reservado por IANA
  // para documentación, nunca registrable). Nada aquí apunta a una entidad real.
  phone: '+51 900 000 001',
  phoneHref: 'tel:+51900000001',
  emergency: '+51 900 000 002',
  whatsapp: '51900000001',
  whatsappMsg: 'Hola, quisiera cotizar un proyecto con ConstructorArea',
  email: 'proyectos@constructorarea.example',
  address: 'Av. Ejemplo 1234, Lima — Perú',
  hours: 'Lun a Vie · 8:00 a.m. — 6:00 p.m. · Sáb 8:00 a.m. — 1:00 p.m.',
  founded: 2004,
  social: {
    facebook: '#',
    instagram: '#',
    linkedin: '#',
    youtube: '#',
  },
} as const;

export const waLink = (msg: string = site.whatsappMsg) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export const nav = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Equipo', href: '#equipo' },
  { label: 'Contacto', href: '#contacto' },
] as const;

/* ---------------------------------------------------------------- Industrias */

export type Industry = {
  id: string;
  title: string;
  text: string;
  icon: string;
  featured?: boolean;
};

export const industries: Industry[] = [
  {
    id: 'automatizacion',
    title: 'Industria de Automatización',
    text: 'Integramos control, instrumentación y sistemas SCADA para plantas que necesitan operar sin pausas.',
    icon: 'cog',
  },
  {
    id: 'construccion',
    title: 'Industria de Construcción',
    text: 'Obra civil pesada, estructuras metálicas y edificaciones industriales llave en mano.',
    icon: 'crane',
    featured: true,
  },
  {
    id: 'inmobiliaria',
    title: 'Sector Inmobiliario',
    text: 'Desarrollo, habilitación urbana y gerencia de proyectos residenciales y comerciales.',
    icon: 'building',
  },
];

/* ---------------------------------------------------------------- Servicios */

export type Service = {
  id: string;
  title: string;
  text: string;
  icon: string;
  /** Dato duro que sustenta la capacidad, no una promesa genérica. */
  metric: string;
  points: string[];
  image?: string;
  featured?: boolean;
};

export const services: Service[] = [
  {
    id: 'obra-civil',
    title: 'Obra civil y movimiento de tierras',
    text: 'Excavación masiva, cimentaciones profundas y pavimentos industriales de alto tránsito. Operamos flota propia de 34 equipos, así que el rendimiento no depende de un alquiler que llega tarde.',
    icon: 'excavator',
    metric: '1.8 M m³ movidos en 2025',
    points: [
      'Pilotes hasta 28 m de profundidad',
      'Losas industriales de 20 a 35 cm',
      'Rendimiento medido: 4 200 m³/día',
    ],
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1100&q=70',
    featured: true,
  },
  {
    id: 'petroleo',
    title: 'Petróleo, gas y energía',
    text: 'Montaje de líneas, tanques y estaciones con procedimientos escritos y soldadores homologados en taller propio.',
    icon: 'flame',
    metric: 'Tanques de 500 a 20 000 m³',
    points: ['Spools y racks de tubería', 'Tanques atmosféricos de acero', 'Paradas de planta de 72 h'],
  },
  {
    id: 'mecanica',
    title: 'Estructuras y fabricación mecánica',
    text: 'Taller propio de 2 400 m² con puente grúa de 20 t: fabricamos, granallamos y pintamos antes de llegar a obra.',
    icon: 'wrench',
    metric: '480 t de acero al año',
    points: ['Naves y racks metálicos', 'Granallado y pintura industrial', 'Montaje con torque controlado'],
  },
  {
    id: 'electrico',
    title: 'Montaje electromecánico',
    text: 'Subestaciones, tableros y redes de media y baja tensión con protocolos de prueba y puesta en marcha.',
    icon: 'bolt',
    metric: 'Hasta 22.9 kV',
    points: ['Subestaciones compactas', 'Tableros MT/BT', 'Pruebas Megger y termografía'],
  },
  {
    id: 'quimicos',
    title: 'Plantas de proceso químico',
    text: 'Contención secundaria, recubrimientos anticorrosivos y manejo seguro de sustancias peligrosas.',
    icon: 'flask',
    metric: 'Habilitación sanitaria vigente',
    points: ['Pozas de contención', 'Revestimientos epóxicos', 'Sistemas de venteo'],
  },
  {
    id: 'desarrollo',
    title: 'Ingeniería y gerencia de proyectos',
    text: 'Expediente técnico, ingeniería de detalle y dirección de obra con control de costos semanal.',
    icon: 'ruler',
    metric: 'Modelado BIM coordinado',
    points: ['Expediente técnico completo', 'Compatibilización BIM', 'Supervisión y valorizaciones'],
  },
];

/* ---------------------------------------------------------------- Métricas */

export const stats = [
  { value: 2200, suffix: '+', label: 'Obras entregadas', note: 'desde 2004', icon: 'briefcase' },
  { value: 3100, suffix: '+', label: 'Personas en planilla', note: 'pico de obra 2025', icon: 'users' },
  { value: 96, suffix: '%', label: 'Entregas en plazo', note: 'últimos 24 meses', icon: 'clock' },
  { value: 34, suffix: '', label: 'Equipos propios', note: 'sin alquiler de terceros', icon: 'truck' },
] as const;

/* ---------------------------------------------------------------- Proyectos */

export type Project = {
  id: string;
  title: string;
  category: string;
  categoryId: string;
  location: string;
  year: string;
  /** El dato que hace comparable la obra: metrado, potencia, tonelaje. */
  metric: string;
  image: string;
  /** Controla el tamaño en la retícula: rompe la simetría del grid. */
  size?: 'hero' | 'wide' | 'tall';
};

export const projectFilters = [
  { id: 'todos', label: 'Todos' },
  { id: 'industrial', label: 'Industrial' },
  { id: 'energia', label: 'Energía' },
  { id: 'civil', label: 'Obra civil' },
  { id: 'edificacion', label: 'Edificación' },
] as const;

export const projects: Project[] = [
  {
    id: 'planta-sur',
    title: 'Planta de Proceso Sur',
    category: 'Industrial',
    categoryId: 'industrial',
    location: 'Pisco, Ica',
    year: '2025',
    metric: '8 400 m² techados · 310 t de acero',
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=70',
    size: 'hero',
  },
  {
    id: 'subestacion-norte',
    title: 'Subestación Eléctrica Norte',
    category: 'Energía',
    categoryId: 'energia',
    location: 'Trujillo, La Libertad',
    year: '2025',
    metric: '22.9 kV · 2 celdas de llegada',
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'viaducto',
    title: 'Viaducto Av. Meridia',
    category: 'Obra civil',
    categoryId: 'civil',
    location: 'Lima, Lima',
    year: '2024',
    metric: '640 m de tablero · 48 pilotes',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=70',
    size: 'tall',
  },
  {
    id: 'torre-corporativa',
    title: 'Torre Corporativa Meridia',
    category: 'Edificación',
    categoryId: 'edificacion',
    location: 'Lima, Lima',
    year: '2024',
    metric: '14 pisos · 5 sótanos',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'almacen-logistico',
    title: 'Centro Logístico Vertex',
    category: 'Industrial',
    categoryId: 'industrial',
    location: 'Chilca, Cañete',
    year: '2023',
    metric: '12 200 m² · 18 andenes',
    image:
      'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=70',
    size: 'wide',
  },
  {
    id: 'parque-solar',
    title: 'Parque Solar Solterra',
    category: 'Energía',
    categoryId: 'energia',
    location: 'Tacna, Tacna',
    year: '2023',
    metric: '18 MWp · 32 000 módulos',
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'planta-tratamiento',
    title: 'Planta de Tratamiento Nova',
    category: 'Obra civil',
    categoryId: 'civil',
    location: 'Arequipa, Arequipa',
    year: '2022',
    metric: '120 L/s de caudal de diseño',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'condominio',
    title: 'Condominio Los Álamos',
    category: 'Edificación',
    categoryId: 'edificacion',
    location: 'Surco, Lima',
    year: '2022',
    metric: '96 departamentos · 3 torres',
    image:
      'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=900&q=70',
  },
];

/* ---------------------------------------------------------------- Proceso */

export const processSteps = [
  {
    step: '01',
    title: 'Visita técnica y levantamiento',
    text: 'Vamos a tu terreno con estación total y dron. Medimos condiciones reales, revisamos accesos e identificamos los riesgos que suelen encarecer una obra a mitad de camino.',
    deliverable: 'Informe de sitio + registro topográfico',
    time: 'Día 1 a 3',
    icon: 'search',
  },
  {
    step: '02',
    title: 'Ingeniería y presupuesto cerrado',
    text: 'Desarrollamos la ingeniería, compatibilizamos en BIM y armamos el presupuesto por partidas. Lo que firmas es lo que pagas.',
    deliverable: 'Expediente técnico + cronograma valorizado',
    time: 'Día 4 a 10',
    icon: 'ruler',
  },
  {
    step: '03',
    title: 'Ejecución con control diario',
    text: 'Cuadrillas propias, charla de 5 minutos cada mañana y protocolos de calidad firmados por partida. Recibes reporte de avance cada viernes.',
    deliverable: 'Valorización semanal + panel fotográfico',
    time: 'Según cronograma',
    icon: 'hardhat',
  },
  {
    step: '04',
    title: 'Entrega, pruebas y postventa',
    text: 'Puesta en marcha asistida, capacitación a tu equipo de mantenimiento y dos visitas de postventa incluidas dentro de la garantía.',
    deliverable: 'Dossier de calidad + planos as-built',
    time: 'Cierre + 12 meses',
    icon: 'check-circle',
  },
] as const;

/* ---------------------------------------------------------------- Ventajas */

export const advantages = [
  {
    figure: '0.4',
    title: 'Índice de accidentabilidad',
    text: 'Frente al 2.1 promedio del sector construcción en Perú. Programa SSOMA auditado cada trimestre por un tercero.',
    icon: 'shield',
  },
  {
    figure: '96%',
    title: 'Obras entregadas en plazo',
    text: 'Medido sobre los 47 contratos cerrados entre 2024 y 2025, contra la fecha contractual original.',
    icon: 'clock',
  },
  {
    figure: '34',
    title: 'Equipos propios en flota',
    text: 'Excavadoras, grúas y volquetes propios. No paramos obra esperando que un alquiler se libere.',
    icon: 'truck',
  },
  {
    figure: '0',
    title: 'Adicionales fuera de contrato',
    text: 'Solo se valoriza lo que el cliente aprueba por escrito como cambio de alcance. Sin reajustes sorpresa.',
    icon: 'wallet',
  },
] as const;

export const skills = [
  { label: 'Obra civil y estructuras', value: 96 },
  { label: 'Montaje electromecánico', value: 92 },
  { label: 'Gerencia de proyectos', value: 88 },
  { label: 'Seguridad y medio ambiente', value: 98 },
] as const;

/* ---------------------------------------------------------------- Equipo */

/**
 * Personas ficticias. Sin fotografías: se renderiza un avatar de iniciales para no
 * atribuir un cargo inventado al rostro de una persona real.
 */
export const team = [
  { name: 'Ricardo Salazar', initials: 'RS', role: 'Gerente de Proyectos', icon: 'briefcase' },
  { name: 'Andrea Villanueva', initials: 'AV', role: 'Jefa de Ingeniería', icon: 'ruler' },
  { name: 'Marco Quispe', initials: 'MQ', role: 'Residente de Obra', icon: 'hardhat' },
  { name: 'Lucía Ferrer', initials: 'LF', role: 'Supervisora SSOMA', icon: 'shield' },
] as const;

/* ---------------------------------------------------------------- Testimonios */

export const testimonials = [
  {
    quote:
      'Ejecutaron el montaje de nuestra línea de producción en 11 semanas, tres antes de lo previsto. El control de calidad fue impecable.',
    name: 'Jorge Medina',
    role: 'Gerente de Planta · Nova Alimentos',
    rating: 5,
  },
  {
    quote:
      'Lo que más valoramos fue la transparencia: cada valorización llegó con sustento fotográfico y sin adicionales fuera de contrato.',
    name: 'Claudia Rojas',
    role: 'Directora de Infraestructura · Grupo Solterra',
    rating: 5,
  },
  {
    quote:
      'Trabajaron en una planta operativa sin detener la producción. La coordinación de seguridad fue el mejor estándar que hemos visto.',
    name: 'Fernando Ríos',
    role: 'Superintendente · Minera Caldera',
    rating: 5,
  },
] as const;

/* ---------------------------------------------------------------- Blog */

export const posts = [
  {
    title: 'Cómo elegir el sistema de cimentación correcto para suelos blandos',
    category: 'Ingeniería',
    date: '12 Jul 2026',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=70',
  },
  {
    title: '5 controles de seguridad que no pueden faltar en un montaje en altura',
    category: 'Seguridad',
    date: '28 Jun 2026',
    image:
      'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=70',
  },
  {
    title: 'Presupuesto cerrado vs. costos reembolsables: qué conviene a tu obra',
    category: 'Gestión',
    date: '09 Jun 2026',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=70',
  },
] as const;

/* ---------------------------------------------------------------- FAQ */

export const faqs = [
  {
    q: '¿Cuánto demora recibir una cotización?',
    a: 'Para proyectos estándar entregamos la propuesta en 48 horas hábiles luego de la visita técnica. En obras de mayor envergadura el plazo es de 5 a 7 días, porque incluye ingeniería preliminar y cronograma valorizado.',
  },
  {
    q: '¿Trabajan en provincias fuera de Lima?',
    a: 'Sí. Tenemos frentes de trabajo activos en Ica, Arequipa, La Libertad, Tacna y Piura. Para obras fuera de Lima incluimos en el presupuesto la movilización de personal y maquinaria.',
  },
  {
    q: '¿Qué incluye el presupuesto cerrado?',
    a: 'Incluye materiales, mano de obra, equipos, dirección técnica, plan SSOMA y dossier de calidad. Solo se valoriza adicional lo que el cliente solicite por escrito como cambio de alcance.',
  },
  {
    q: '¿Pueden ejecutar obra sin detener nuestra operación?',
    a: 'Es una de nuestras especialidades. Diseñamos secuencias por frentes, trabajos en ventanas nocturnas y aislamientos temporales para intervenir plantas en funcionamiento.',
  },
  {
    q: '¿Qué garantía ofrecen sobre los trabajos?',
    a: 'Doce meses de garantía sobre montaje y acabados, y hasta cinco años en estructuras según lo establecido por norma. Incluimos dos visitas de postventa sin costo.',
  },
] as const;

/* ---------------------------------------------------------------- Certificaciones */

/** Rótulos genéricos: no se invoca ningún esquema ni organismo certificador real. */
export const certifications = [
  { code: 'Calidad', label: 'Sistema de gestión' },
  { code: 'Seguridad', label: 'Programa SSOMA' },
  { code: 'Ambiental', label: 'Plan de manejo' },
  { code: 'Proveedor', label: 'Registro vigente' },
] as const;
