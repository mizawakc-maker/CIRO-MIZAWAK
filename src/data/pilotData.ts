import { IMAGES } from '../assets/images';

export interface PilotProfile {
  name: string;
  raceNumber: number;
  category: string;
  championship: string;
  location: string;
  age: number;
  debutAge: number;
  heroQuote: string;
  project2027Quote: string;
  creativeConcept: string;
  phone: string;
  whatsappFormatted: string;
  whatsappDirectUrl: string;
  instagram: string;
  instagramUrl: string;
  email: string;
}

export const PILOT_PROFILE: PilotProfile = {
  name: 'CIRO MIZAWAK',
  raceNumber: 38,
  category: 'JUNIOR A',
  championship: 'KARTING ENTRERRIANO',
  location: 'Paraná, Entre Ríos, Argentina',
  age: 14,
  debutAge: 4,
  heroQuote: 'EL AUTOMOVILISMO NO SOLO ES MI DEPORTE, ES MI VIDA DESDE QUE TENGO MEMORIA.',
  project2027Quote: 'LOS GRANDES OBJETIVOS SE CONSTRUYEN CON ESFUERZO, CONSTANCIA Y UN EQUIPO QUE ACOMPAÑA.',
  creativeConcept: 'NO SE TRATA SOLAMENTE DE CORRER. SE TRATA DE CONSTRUIR UN CAMINO HACIA LOS GRANDES SUEÑOS.',
  phone: '3434651834',
  whatsappFormatted: '+54 9 343 465-1834',
  whatsappDirectUrl: 'https://wa.me/5493434651834?text=Hola%20Ciro,%20te%20contacto%20desde%20tu%20sitio%20web%20para%20conversar%20sobre%20una%20propuesta%20de%20patrocinio%20deportivo.',
  instagram: '@ciromiza_38',
  instagramUrl: 'https://instagram.com/ciromiza_38',
  email: 'mizawakc@gmail.com',
};

export interface TimelineMilestone {
  year: string;
  title: string;
  summary: string;
  highlights: string[];
  categoryBadge?: string;
  isSpecial?: boolean;
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: '2017',
    title: 'Primer Triunfo & Despegue en Pista',
    summary: 'Primer triunfo oficial en karting y cosecha de tres podios en su temporada inicial de carreras puntuables.',
    highlights: ['1er triunfo en karting', '3 podios en la temporada', 'Inicios en Victoria Autoclub y Karting Río Paraná'],
    categoryBadge: 'Inicios de Competición',
  },
  {
    year: '2018',
    title: 'Consolidación en Pista',
    summary: 'Temporada de alta regularidad sumando varios podios en diferentes circuitos entrerrianos.',
    highlights: ['Múltiples podios en el año', 'Afianzamiento en técnicas de sobrepaso y trazadas'],
    categoryBadge: 'Escuela de Pilotos',
  },
  {
    year: '2020 - 2021',
    title: 'Período de Pandemia & Preparación Física',
    summary: 'A pesar del parate obligatorio en la actividad de competición por la pandemia, mantuvo su preparación física, mental y entrenamiento técnico para regresar más fuerte.',
    highlights: ['Entrenamiento en simuladores de alta fidelidad', 'Rutina de preparación física para pilotos'],
    categoryBadge: 'Resiliencia y Entrenamiento',
    isSpecial: true,
  },
  {
    year: '2022',
    title: 'Retorno Fuerte al Podio',
    summary: 'Gran regreso a la pista con ritmo competitivo inmediato logrando tres podios durante el año.',
    highlights: ['3 podios en el campeonato', 'Adaptación a nuevas reglamentaciones técnicas'],
    categoryBadge: 'Regreso Competitivo',
  },
  {
    year: '2023',
    title: 'Cambio de Categoría a 150 Junior',
    summary: 'Salto clave en potencia y exigencia técnica. Ciro demostró rápida adaptación coronada con dos podios y una resonante victoria.',
    highlights: ['1 Victoria destacada', '2 Podios en 150 Junior', 'Mayor potencia y velocidad de curva'],
    categoryBadge: 'Categoría 150 Junior',
  },
  {
    year: '2024',
    title: 'Doble Victoria en Distintos Campeonatos',
    summary: 'Año de notable madurez conductiva: dos triunfos y dos podios compitiendo en distintos trazados y certámenes.',
    highlights: ['2 Triunfos provinciales', '2 Podios adicionales', 'Presencia constante en el grupo de punta'],
    categoryBadge: 'Multi-Campeonatos',
  },
  {
    year: '2025',
    title: 'Debut en Asfalto & Pelea por el Título',
    summary: 'Debut absoluto en asfalto dentro del Campeonato Entrerriano de Karting. Campaña consagratoria con tres victorias en la categoría 150 Promocional y pelea directa por el título.',
    highlights: ['3 Victorias en Campeonato Entrerriano de Karting', 'Debut y dominio en circuitos de asfalto', 'Pelea hasta la última fecha por el campeonato'],
    categoryBadge: '150 Promocional Asfalto',
    isSpecial: true,
  },
  {
    year: '2026',
    title: 'Ascenso a la Categoría Junior A',
    summary: 'Salto a la máxima categoría juvenil del Karting Entrerriano. Una etapa estratégica de aprendizaje, roce contra los mejores pilotos y máximo crecimiento deportivo.',
    highlights: ['Junior A: Máxima categoría del Karting Entrerriano', 'Velocidad de punta y setup técnico avanzado', 'Trampolín natural hacia los monoplazas y autos de turismo'],
    categoryBadge: 'Junior A (Presente)',
    isSpecial: true,
  },
];

export interface VerifiedAchievement {
  id: string;
  title: string;
  location: string;
  circuit: string;
  year: string;
  description: string;
  image: string;
  badge: string;
}

export const VERIFIED_ACHIEVEMENTS: VerifiedAchievement[] = [
  {
    id: 'primer-triunfo',
    title: 'Primer Triunfo en Karting',
    location: 'Entre Ríos',
    circuit: 'Circuito Río Paraná',
    year: '2017',
    description: 'La primera victoria oficial que marcó el inicio de una vocación deportiva inquebrantable.',
    image: IMAGES.podium,
    badge: '1° Triunfo Histórico',
  },
  {
    id: 'victoria-victoria',
    title: 'Victoria en Victoria',
    location: 'Victoria, Entre Ríos',
    circuit: 'Victoria Autoclub',
    year: 'Historial',
    description: 'Triunfo resonante en el emblemático circuito de Victoria, cuna del karting regional.',
    image: IMAGES.victoriaWin,
    badge: '1° Puesto',
  },
  {
    id: 'victoria-gualeguay',
    title: 'Victoria en Gualeguay',
    location: 'Gualeguay, Entre Ríos',
    circuit: 'Kartódromo de Gualeguay',
    year: 'Historial',
    description: 'Carrera estratégica con maniobras decisivas en las últimas vueltas para subir a lo más alto del podio.',
    image: IMAGES.battle,
    badge: '1° Puesto',
  },
  {
    id: 'triunfo-concordia',
    title: 'Triunfo en Concordia',
    location: 'Concordia, Entre Ríos',
    circuit: 'Autódromo Ciudad de Concordia',
    year: 'Historial',
    description: 'Dominio de punta a punta en uno de los circuitos más técnicos y veloces de la provincia.',
    image: IMAGES.rain,
    badge: '1° Puesto',
  },
  {
    id: 'triunfo-la-paz',
    title: 'Triunfo en La Paz',
    location: 'La Paz, Entre Ríos',
    circuit: 'Kartódromo de La Paz',
    year: 'Historial',
    description: 'Consagración en pista difícil con gran gestión de neumáticos y ritmo demoledor.',
    image: IMAGES.hero,
    badge: '1° Puesto',
  },
];

export interface SponsorshipTier {
  id: string;
  name: string;
  tagline: string;
  kartLocation: string;
  suitLocation: string;
  socialExposure: string;
  commercialBenefits: string[];
  suggestedInvestment: string;
  popular?: boolean;
}

export const SPONSORSHIP_TIERS: SponsorshipTier[] = [
  {
    id: 'principal',
    name: 'SPONSOR PRINCIPAL',
    tagline: 'Máxima visibilidad e identidad asociada al proyecto',
    kartLocation: 'Pontones laterales completos + Trompa frontal + Visor central',
    suitLocation: 'Pecho principal buzo antiflama + Espalda central + Gorra oficial',
    socialExposure: 'Mención prioritaria en todas las publicaciones, reels, videos de onboard y entrevistas',
    commercialBenefits: [
      'Identidad visual dominante en karting y box',
      'Presencia exclusiva en podios, conferencia y notas de prensa',
      'Generación de contenido promocional exclusivo con Ciro y su karting para la marca',
      'Pases VIP para acompañar al equipo en boxes durante todas las fechas',
      'Espacio para activación publicitaria o exhibición del kart en eventos de la empresa',
      'Logotipo de máxima escala en trailer de transporte y banners de paddock',
    ],
    suggestedInvestment: 'A convenir (Espacio Premium Exclusivo)',
    popular: true,
  },
  {
    id: 'oro',
    name: 'SPONSOR ORO',
    tagline: 'Presencia destacada en zonas de alto impacto visual',
    kartLocation: 'Trompa delantera superior + Alerón trasero + Lateral derecho',
    suitLocation: 'Espalda superior + Mangas completas en buzo antiflama',
    socialExposure: 'Reels mensuales dedicados, mención en posts de carrera y stories oficiales',
    commercialBenefits: [
      'Excelente visualización en fotos de carrera y transmisiones',
      'Menciones oficiales en redes sociales y comunicaciones de prensa',
      'Invitaciones al paddock de boxes para directivos o clientes de la empresa',
      'Presencia en indumentaria oficial del equipo técnico y mecánicos',
      'Material fotográfico en alta resolución con presencia de marca para uso publicitario',
    ],
    suggestedInvestment: 'A convenir (Espacio de Alto Impacto)',
  },
  {
    id: 'plata',
    name: 'SPONSOR PLATA',
    tagline: 'Exposición continua y asociación deportiva regional',
    kartLocation: 'Babero frontal inferior + Laterales de defensa',
    suitLocation: 'Hombros y costados de piernas en buzo oficial',
    socialExposure: 'Agradecimientos en publicaciones post-carrera e historias destacadas',
    commercialBenefits: [
      'Visibilidad constante en competencias y entrenamientos',
      'Asociación directa a los valores deportivos de superación y juventud',
      'Logo visible en la indumentaria de entrenamiento y podios',
      'Agradecimiento formal a fin de temporada y reporte fotográfico',
    ],
    suggestedInvestment: 'A convenir (Excelente relación inversión / retorno)',
  },
  {
    id: 'bronce',
    name: 'SPONSOR BRONCE',
    tagline: 'Acompañamiento clave para empresas y comercios',
    kartLocation: 'Protectores de chasis y zonas perimetrales del kart',
    suitLocation: 'Gorra oficial o antebrazo en indumentaria',
    socialExposure: 'Menciones periódicas en Instagram y agradecimientos en carreras',
    commercialBenefits: [
      'Presencia en el kart en todas las fechas del certamen',
      'Reconocimiento en redes sociales oficiales de Ciro Mizawak',
      'Certificado oficial de empresa patrocinadora para exhibir en comercio/sede',
      'Suma de valor a la comunidad automovilística de Entre Ríos',
    ],
    suggestedInvestment: 'A convenir (Accesible y adaptable)',
  },
  {
    id: 'colaborador',
    name: 'SPONSOR COLABORADOR',
    tagline: 'Apoyo logístico, técnico, servicios o canje',
    kartLocation: 'Ubicación en soporte de chasis o casilla de asistencia',
    suitLocation: 'Indumentaria de entrenamiento y gorra',
    socialExposure: 'Mención y agradecimiento en redes por el soporte brindado',
    commercialBenefits: [
      'Posibilidad de patrocinio mediante canje de servicios, combustible o repuestos',
      'Mención en placa de colaboradores y sponsors del proyecto',
      'Asociación de marca con el talento joven de la provincia',
    ],
    suggestedInvestment: 'Servicios, insumos o monto voluntario a convenir',
  },
];

export interface KartSpaceSpot {
  id: string;
  name: string;
  view: 'frontal' | 'lateral' | 'indumentaria';
  coordinates: { x: number; y: number };
  tier: string;
  description: string;
  dimensions: string;
  visibilityScore: string;
  availability: 'disponible' | 'reservado' | 'ocupado';
  sponsorAssigned?: string;
  sponsorLogoUrl?: string;
}

export const KART_SPACES: KartSpaceSpot[] = [
  {
    id: 'trompa-frontal',
    name: 'Trompa Delantera Central',
    view: 'frontal',
    coordinates: { x: 50, y: 35 },
    tier: 'Sponsor Principal / Oro',
    description: 'La zona de mayor impacto visual frontal, visible en todas las fotos de recta, curvas y cámara de largada.',
    dimensions: '35 cm x 18 cm',
    visibilityScore: '10/10 (Frontal Máxima)',
    availability: 'disponible',
  },
  {
    id: 'babero-frontal',
    name: 'Babero y Defensas Delanteras',
    view: 'frontal',
    coordinates: { x: 50, y: 72 },
    tier: 'Sponsor Plata / Bronce',
    description: 'Ubicación en el sector inferior de protección aerodinámica frontal.',
    dimensions: '25 cm x 10 cm',
    visibilityScore: '8/10',
    availability: 'disponible',
  },
  {
    id: 'ponton-izquierdo',
    name: 'Pontón Lateral Izquierdo',
    view: 'lateral',
    coordinates: { x: 42, y: 52 },
    tier: 'Sponsor Principal',
    description: 'Espacio lateral de mayor superficie. Permite logotipo completo y slogan.',
    dimensions: '60 cm x 15 cm',
    visibilityScore: '10/10 (Lateral Dominante)',
    availability: 'disponible',
  },
  {
    id: 'ponton-derecho',
    name: 'Pontón Lateral Derecho',
    view: 'lateral',
    coordinates: { x: 65, y: 52 },
    tier: 'Sponsor Principal / Oro',
    description: 'Enfoca directamente las tomas en curvas a la izquierda y sector de boxes.',
    dimensions: '60 cm x 15 cm',
    visibilityScore: '9.5/10',
    availability: 'disponible',
  },
  {
    id: 'pecho-buzo',
    name: 'Pecho Buzo Antiflama',
    view: 'indumentaria',
    coordinates: { x: 50, y: 40 },
    tier: 'Sponsor Principal',
    description: 'El lugar estelar en podios, entrevistas en cámara y fotografías de prensa.',
    dimensions: '25 cm x 12 cm',
    visibilityScore: '10/10 (Podio e Imagen)',
    availability: 'disponible',
  },
  {
    id: 'casco-visor',
    name: 'Visera y Laterales de Casco',
    view: 'indumentaria',
    coordinates: { x: 50, y: 15 },
    tier: 'Sponsor Oro / Exclusivo',
    description: 'La firma del piloto en cada toma de close-up y cámara de a bordo.',
    dimensions: '18 cm x 4 cm',
    visibilityScore: '9.5/10',
    availability: 'disponible',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: 'competencia' | 'kart' | 'podios' | 'momentos' | 'equipo';
  categoryLabel: string;
  image: string;
  circuit: string;
  dateOrYear: string;
  description: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  // --- EN COMPETENCIA ---
  {
    id: 'gal-01',
    title: 'Atacando el piano con el #38',
    category: 'competencia',
    categoryLabel: 'En competencia',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.33_ae088fb7.jpeg',
    circuit: 'Karting Entrerriano',
    dateOrYear: 'Asfalto',
    description: 'Ciro trazando la cuerda interna sobre el piano liderando el pelotón en plena carrera.',
  },
  {
    id: 'gal-02',
    title: 'Velocidad pura en barrido lateral',
    category: 'competencia',
    categoryLabel: 'En competencia',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.36_b07998ff.jpeg',
    circuit: 'Karting Entrerriano',
    dateOrYear: 'Asfalto',
    description: 'Toma lateral en movimiento del karting #38 con máxima exposición de pontones y dorsal.',
  },
  {
    id: 'gal-03',
    title: 'Duelo bajo lluvia intensa',
    category: 'competencia',
    categoryLabel: 'En competencia',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.49_7c1e3552.jpeg',
    circuit: 'Karting Entrerriano',
    dateOrYear: 'Fecha con lluvia',
    description: 'Control total en pista mojada defendiendo la posición entre el spray de agua.',
  },
  {
    id: 'gal-04',
    title: 'Lucha rueda a rueda en curva',
    category: 'competencia',
    categoryLabel: 'En competencia',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.51_104c203f.jpeg',
    circuit: 'Karting Entrerriano',
    dateOrYear: 'Asfalto',
    description: 'Maniobra ajustada por el interno defendiendo el lugar frente a un rival directo.',
  },
  {
    id: 'gal-05',
    title: 'En el vértice frente a los neumáticos',
    category: 'competencia',
    categoryLabel: 'En competencia',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.17.00_f802cef6.jpeg',
    circuit: 'Karting Entrerriano',
    dateOrYear: 'Asfalto',
    description: 'Trazada limpia y agresiva con el chasis #38 bajo el sol de la tarde.',
  },
  {
    id: 'gal-06',
    title: 'Liderando el duelo en recta',
    category: 'competencia',
    categoryLabel: 'En competencia',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.17.03_ae1533e7.jpeg',
    circuit: 'Karting Entrerriano',
    dateOrYear: 'Asfalto',
    description: 'Ciro sosteniendo el liderazgo con la succión de su perseguidor inmediato.',
  },
  {
    id: 'gal-07',
    title: 'Acelerando sobre la recta principal',
    category: 'competencia',
    categoryLabel: 'En competencia',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.17.12_b5852c8b.jpeg',
    circuit: 'Karting Entrerriano',
    dateOrYear: 'Asfalto',
    description: 'Toma dinámica angular con el kart #38 buscando cada décima.',
  },
  {
    id: 'gal-08',
    title: 'Saliendo del viraje con precisión',
    category: 'competencia',
    categoryLabel: 'En competencia',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.34_e2cf9f22.jpeg',
    circuit: 'Karting Entrerriano',
    dateOrYear: 'Asfalto',
    description: 'Perfil tres cuartos delantero en plena aceleración.',
  },
  {
    id: 'gal-09',
    title: 'Mirada fija en el próximo ápice',
    category: 'competencia',
    categoryLabel: 'En competencia',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.37_c4781f33.jpeg',
    circuit: 'Karting Entrerriano',
    dateOrYear: 'Asfalto',
    description: 'Vista frontal de la trompa y el casco en plena salida de curva.',
  },
  {
    id: 'gal-10',
    title: 'Al límite en la chicana',
    category: 'competencia',
    categoryLabel: 'En competencia',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.46_7bedd615.jpeg',
    circuit: 'Karting Entrerriano',
    dateOrYear: 'Asfalto',
    description: 'Máxima concentración pasando milimétricamente junto al cono demarcatorio.',
  },
  {
    id: 'gal-11',
    title: 'Velocidad sostenida en el parcial rápido',
    category: 'competencia',
    categoryLabel: 'En competencia',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.35_cbf07394.jpeg',
    circuit: 'Karting Entrerriano',
    dateOrYear: 'Asfalto',
    description: 'Plano bajo en movimiento destacando el lateral completo del karting #38.',
  },
  {
    id: 'gal-12',
    title: 'Ritmo constante en pista',
    category: 'competencia',
    categoryLabel: 'En competencia',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.35__1__6568a09f.jpeg',
    circuit: 'Karting Entrerriano',
    dateOrYear: 'Asfalto',
    description: 'Perfil completo del piloto y la unidad #38 en sector de media velocidad.',
  },
  {
    id: 'gal-13',
    title: 'En el corazón de la recta',
    category: 'competencia',
    categoryLabel: 'En competencia',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.43_664bd188.jpeg',
    circuit: 'Karting Entrerriano',
    dateOrYear: 'Asfalto',
    description: 'Panorámica del #38 rodando sobre las líneas de partida en la tarde.',
  },

  // --- PODIOS Y VICTORIAS ---
  {
    id: 'gal-14',
    title: 'Primer triunfo en Karting Río Paraná',
    category: 'podios',
    categoryLabel: 'Podios y victorias',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.21_81b85520.jpeg',
    circuit: 'Karting Río Paraná',
    dateOrYear: 'Inicios en competencia',
    description: 'Ciro en lo más alto del podio levantando el trofeo de su histórico primer triunfo.',
  },
  {
    id: 'gal-15',
    title: 'Victoria en Victoria Auto Club',
    category: 'podios',
    categoryLabel: 'Podios y victorias',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.31_957f433b.jpeg',
    circuit: 'Victoria Autoclub',
    dateOrYear: 'Triunfo oficial',
    description: 'Festejo con el número 1 en alto al mando del kart #138 frente al público victoriano.',
  },
  {
    id: 'gal-16',
    title: 'Primera copa junto a papá',
    category: 'podios',
    categoryLabel: 'Podios y victorias',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.05_afffd935.jpeg',
    circuit: 'Circuitos de Entre Ríos',
    dateOrYear: 'Primeros años',
    description: 'Un recuerdo inolvidable celebrando el trofeo con el mismo buzo rojo y azul.',
  },

  // --- EN EL KART ---
  {
    id: 'gal-17',
    title: 'Grilla en Concepción del Uruguay',
    category: 'kart',
    categoryLabel: 'En el kart',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.45__1__0eeb4c25.jpeg',
    circuit: 'Concepción del Uruguay',
    dateOrYear: 'Campeonato Entrerriano',
    description: 'Alineado en su cajón de partida listo para largar la final.',
  },
  {
    id: 'gal-18',
    title: 'Frente a frente en línea de largada',
    category: 'kart',
    categoryLabel: 'En el kart',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.47_f29a2fc4.jpeg',
    circuit: 'Karting Entrerriano',
    dateOrYear: 'Pre-grilla',
    description: 'Toma frontal perfecta del karting #38 minutos antes del semáforo verde.',
  },
  {
    id: 'gal-19',
    title: 'Saliendo por calle de boxes',
    category: 'kart',
    categoryLabel: 'En el kart',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.38__1__a9eead0c.jpeg',
    circuit: 'Calle de boxes',
    dateOrYear: 'Actividad oficial',
    description: 'Ingreso a pista con el casco y la cámara onboard lista para registrar la vuelta.',
  },
  {
    id: 'gal-20',
    title: 'Esperando el turno en parque cerrado',
    category: 'kart',
    categoryLabel: 'En el kart',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.17.09_e5fb4628.jpeg',
    circuit: 'Pre-grilla',
    dateOrYear: 'Karting Entrerriano',
    description: 'En fila detrás de sus rivales segundos antes de salir a pista.',
  },
  {
    id: 'gal-21',
    title: 'En parque cerrado sobre el carro',
    category: 'kart',
    categoryLabel: 'En el kart',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.38_06802838.jpeg',
    circuit: 'Boxes y balanza',
    dateOrYear: 'Revisión técnica',
    description: 'Ciro reposando sobre la unidad #38 en la zona de balanza y técnica.',
  },
  {
    id: 'gal-22',
    title: 'Listo bajo la carpa de boxes',
    category: 'kart',
    categoryLabel: 'En el kart',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.17.14_8adf30e0.jpeg',
    circuit: 'Boxes y Paddock',
    dateOrYear: 'Jornada de carrera',
    description: 'El karting #38 con su estética negra y roja listo para salir a entrenar.',
  },
  {
    id: 'gal-23',
    title: 'Primeros kilómetros con el #26',
    category: 'kart',
    categoryLabel: 'En el kart',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.09_cde8f5f0.jpeg',
    circuit: 'Circuitos Entrerrianos',
    dateOrYear: 'Categoría Escuela',
    description: 'Una de sus primeras experiencias al volante de un karting propio.',
  },
  {
    id: 'gal-24',
    title: 'Pulgar arriba arriba del #26',
    category: 'kart',
    categoryLabel: 'En el kart',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.30_1218dcff.jpeg',
    circuit: 'Circuitos Entrerrianos',
    dateOrYear: 'Etapa formativa',
    description: 'La sonrisa de siempre antes de salir a girar con casco y buzo.',
  },
  {
    id: 'gal-25',
    title: 'El primer karting en casa (#46)',
    category: 'kart',
    categoryLabel: 'En el kart',
    image: '/assets/aistudio/IMG_20240319_180830_355.jpg_810f3dac.jpeg',
    circuit: 'Paraná, Entre Ríos',
    dateOrYear: 'Infancia',
    description: 'Desde muy chico probando la posición de manejo y soñando con las pistas.',
  },

  // --- EQUIPO Y PREPARACIÓN ---
  {
    id: 'gal-26',
    title: 'Últimas indicaciones en la grilla',
    category: 'equipo',
    categoryLabel: 'Equipo y preparación',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.17.11_bbf16505.jpeg',
    circuit: 'Grilla de partida',
    dateOrYear: 'Karting Entrerriano',
    description: 'Charla técnica de estrategia antes de bajar la visera y acelerar.',
  },
  {
    id: 'gal-27',
    title: 'Estrategia en familia antes de largar',
    category: 'equipo',
    categoryLabel: 'Equipo y preparación',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.40_99694cdd.jpeg',
    circuit: 'Grilla de partida',
    dateOrYear: 'Karting Entrerriano',
    description: 'Acompañamiento constante en cada cajón de largada junto a su papá.',
  },
  {
    id: 'gal-28',
    title: 'Trabajo en equipo en la línea de partida',
    category: 'equipo',
    categoryLabel: 'Equipo y preparación',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.44_f8155dc7.jpeg',
    circuit: 'Grilla de partida',
    dateOrYear: 'Karting Entrerriano',
    description: 'Últimos ajustes y concentración compartida antes de la vuelta previa.',
  },
  {
    id: 'gal-29',
    title: 'Concentración y ajuste del casco',
    category: 'equipo',
    categoryLabel: 'Equipo y preparación',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.45_3ca057b1.jpeg',
    circuit: 'Boxes y Paddock',
    dateOrYear: 'Pre-salida',
    description: 'El ritual de abrochar el casco y enfocarse únicamente en la carrera.',
  },
  {
    id: 'gal-30',
    title: 'Enfoque previo a la competencia',
    category: 'equipo',
    categoryLabel: 'Equipo y preparación',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.52_140b3897.jpeg',
    circuit: 'Boxes y Paddock',
    dateOrYear: 'Karting Entrerriano',
    description: 'Con el buzo Sparco oficial y el casco personalizado antes de salir a girar.',
  },
  {
    id: 'gal-31',
    title: 'Detalles del casco y visor iridiscente',
    category: 'equipo',
    categoryLabel: 'Equipo y preparación',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.55_7f53a1db.jpeg',
    circuit: 'Boxes y Paddock',
    dateOrYear: 'Equipamiento oficial',
    description: 'Identidad propia en el casco con diseño rojo, blanco y plata junto a cámara onboard.',
  },
  {
    id: 'gal-32',
    title: 'Arte lateral del casco oficial',
    category: 'equipo',
    categoryLabel: 'Equipo y preparación',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.58_1c8d7bdd.jpeg',
    circuit: 'Boxes y Paddock',
    dateOrYear: 'Equipamiento oficial',
    description: 'Primer plano del diseño personalizado que identifica a Ciro en cada pista.',
  },
  {
    id: 'gal-33',
    title: 'Colocándose los guantes en el box',
    category: 'equipo',
    categoryLabel: 'Equipo y preparación',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.17.16_e1cae0fb.jpeg',
    circuit: 'Boxes',
    dateOrYear: 'Preparación',
    description: 'Indumentaria completa lista para salir a pista.',
  },
  {
    id: 'gal-34',
    title: 'Momento de calma en el paddock',
    category: 'equipo',
    categoryLabel: 'Equipo y preparación',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.39_442a4fa3.jpeg',
    circuit: 'Boxes y Paddock',
    dateOrYear: 'Karting Entrerriano',
    description: 'Analizando la pista entre tandas de entrenamiento y clasificación.',
  },
  {
    id: 'gal-35',
    title: 'En silencio antes de salir a clasificar',
    category: 'equipo',
    categoryLabel: 'Equipo y preparación',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.17.05_dba2d339.jpeg',
    circuit: 'Boxes y Paddock',
    dateOrYear: 'Karting Entrerriano',
    description: 'Descanso breve y mentalización junto a la trompa del #38.',
  },

  // --- MOMENTOS ESPECIALES ---
  {
    id: 'gal-36',
    title: 'Abrazo al finalizar la carrera',
    category: 'momentos',
    categoryLabel: 'Momentos especiales',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.41_e4c03008.jpeg',
    circuit: 'Parque cerrado',
    dateOrYear: 'Karting Entrerriano',
    description: 'La emoción compartida con su equipo y familia al bajar del karting.',
  },
  {
    id: 'gal-37',
    title: 'Respeto y camaradería en pista',
    category: 'momentos',
    categoryLabel: 'Momentos especiales',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.42_afb569e7.jpeg',
    circuit: 'Boxes y Paddock',
    dateOrYear: 'Valores del deporte',
    description: 'Saludo entre competidores tras una gran batalla en pista.',
  },
  {
    id: 'gal-38',
    title: 'El primer buzo de competición',
    category: 'momentos',
    categoryLabel: 'Momentos especiales',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.48_ba4482d9.jpeg',
    circuit: 'Paraná, Entre Ríos',
    dateOrYear: 'Infancia',
    description: 'Cuando el sueño todavía era grande para el cuerpo, pero la pasión ya era total.',
  },
  {
    id: 'gal-39',
    title: 'Acompañando a papá en pista (#48)',
    category: 'momentos',
    categoryLabel: 'Momentos especiales',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.17_0ab9cdda.jpeg',
    circuit: 'Autódromo',
    dateOrYear: 'Desde muy pequeño',
    description: 'Dando sus primeras vueltas arriba del karting de su papá Gustavo.',
  },
  {
    id: 'gal-40',
    title: 'Mismos colores, misma pasión',
    category: 'momentos',
    categoryLabel: 'Momentos especiales',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.15_5a743a62.jpeg',
    circuit: 'Boxes',
    dateOrYear: 'Infancia',
    description: 'Un fin de semana cualquiera de carreras compartiendo el buzo junto a su papá.',
  },
  {
    id: 'gal-41',
    title: 'Selfie en la carpa de boxes',
    category: 'momentos',
    categoryLabel: 'Momentos especiales',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.27_cf69fe68.jpeg',
    circuit: 'Boxes',
    dateOrYear: 'Infancia',
    description: 'Momentos de familia que construyeron el vínculo inquebrantable con el automovilismo.',
  },
  {
    id: 'gal-42',
    title: 'Tardes de entrenamiento en Nahuel Kart',
    category: 'momentos',
    categoryLabel: 'Momentos especiales',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.24_d9341be9.jpeg',
    circuit: 'Nahuel Kart',
    dateOrYear: 'Primeras prácticas',
    description: 'Junto al kart #16 dando los primeros giros al atardecer.',
  },
  {
    id: 'gal-43',
    title: 'Dando los primeros pasos con el buzo puesto',
    category: 'momentos',
    categoryLabel: 'Momentos especiales',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.15.59_9bab5780.jpeg',
    circuit: 'Circuitos Entrerrianos',
    dateOrYear: 'Infancia',
    description: 'La pasión que nació desde la infancia y hoy sigue creciendo en cada fecha.',
  },
];
