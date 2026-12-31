-- ====================================================================
-- ESQUEMA DE BASE DE DATOS SUPABASE - CIRO MIZAWAK #38 KARTING
-- Ejecutar en el Editor SQL de tu proyecto Supabase (SQL Editor)
-- ====================================================================

-- 1. Habilitar extensión UUID
create extension if not exists "uuid-ossp";

-- 2. TABLA DE PROPUESTAS DE PATROCINIO (sponsorship_proposals)
create table if not exists public.sponsorship_proposals (
    id uuid primary key default uuid_generate_v4(),
    full_name text not null,
    company text not null,
    email text not null,
    phone text not null,
    proposal_type text not null,
    message text not null,
    status text not null default 'pendiente', -- 'pendiente', 'en_contacto', 'aprobado', 'archivado'
    estimated_amount text,
    notes text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Índices para búsqueda rápida
create index if not exists idx_proposals_status on public.sponsorship_proposals(status);
create index if not exists idx_proposals_created_at on public.sponsorship_proposals(created_at desc);

-- 3. TABLA DE FOTOS DE GALERÍA (gallery_photos)
create table if not exists public.gallery_photos (
    id uuid primary key default uuid_generate_v4(),
    title text not null,
    category text not null, -- 'competencia', 'kart', 'podios', 'momentos', 'equipo'
    category_label text not null,
    image_url text not null,
    circuit text,
    date_or_year text,
    description text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. TABLA DE NIVELES DE PATROCINIO Y PRECIOS (sponsorship_tiers)
create table if not exists public.sponsorship_tiers (
    id text primary key,
    name text not null,
    tagline text not null,
    kart_location text not null,
    suit_location text not null,
    social_exposure text not null,
    commercial_benefits jsonb not null default '[]'::jsonb,
    suggested_investment text not null,
    popular boolean default false,
    display_order integer default 0,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. TABLA DE ESPACIOS PUBLICITARIOS EN EL KART (kart_spaces)
create table if not exists public.kart_spaces (
    id text primary key,
    name text not null,
    view text not null,
    coordinates jsonb not null,
    tier text not null,
    description text not null,
    dimensions text not null,
    visibility_score text not null,
    availability text not null default 'disponible', -- 'disponible', 'reservado', 'ocupado'
    sponsor_assigned text,
    sponsor_logo_url text,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. POLÍTICAS DE SEGURIDAD (Row Level Security - RLS)
alter table public.sponsorship_proposals enable row level security;
alter table public.gallery_photos enable row level security;
alter table public.sponsorship_tiers enable row level security;
alter table public.kart_spaces enable row level security;

create policy "Lectura pública de espacios kart" on public.kart_spaces for select using (true);
create policy "Gestión de espacios kart" on public.kart_spaces for all using (true);

-- Permitir a cualquier visitante enviar una propuesta de patrocinio (INSERT público)
create policy "Cualquiera puede enviar propuesta de patrocinio"
on public.sponsorship_proposals
for insert
with check (true);

-- Permitir lectura y gestión de propuestas (público / anon para el panel o usuarios autenticados)
create policy "Lectura de propuestas"
on public.sponsorship_proposals
for select
using (true);

create policy "Actualización de propuestas"
on public.sponsorship_proposals
for update
using (true);

create policy "Eliminación de propuestas"
on public.sponsorship_proposals
for delete
using (true);

-- Galería: lectura pública y escritura abierta
create policy "Lectura pública de galería"
on public.gallery_photos
for select
using (true);

create policy "Gestión de fotos de galería"
on public.gallery_photos
for all
using (true);

-- Niveles de patrocinio: lectura pública y actualización
create policy "Lectura pública de sponsors"
on public.sponsorship_tiers
for select
using (true);

create policy "Actualización de sponsors"
on public.sponsorship_tiers
for all
using (true);

-- 6. DATOS INICIALES (SEED DATA)
insert into public.sponsorship_tiers (id, name, tagline, kart_location, suit_location, social_exposure, commercial_benefits, suggested_investment, popular, display_order)
values
(
    'principal',
    'SPONSOR PRINCIPAL',
    'Máxima visibilidad e identidad asociada al proyecto',
    'Pontones laterales completos + Trompa frontal + Visor central',
    'Pecho principal buzo antiflama + Espalda central + Gorra oficial',
    'Mención prioritaria en todas las publicaciones, reels, videos de onboard y entrevistas',
    '["Identidad visual dominante en karting y box", "Presencia exclusiva en podios, conferencia y notas de prensa", "Generación de contenido promocional exclusivo con Ciro y su karting", "Pases VIP para acompañar al equipo en boxes", "Espacio para activación publicitaria o exhibición del kart en eventos", "Logotipo de máxima escala en trailer de transporte"]'::jsonb,
    'A convenir (Espacio Premium Exclusivo)',
    true,
    1
),
(
    'oro',
    'SPONSOR ORO',
    'Presencia destacada en zonas de alto impacto visual',
    'Trompa delantera superior + Alerón trasero + Lateral derecho',
    'Espalda superior + Mangas completas en buzo antiflama',
    'Reels mensuales dedicados, mención en posts de carrera y stories oficiales',
    '["Excelente visualización en fotos de carrera y transmisiones", "Menciones oficiales en redes sociales y comunicaciones de prensa", "Invitaciones al paddock de boxes para directivos o clientes", "Presencia en indumentaria oficial del equipo técnico y mecánicos", "Material fotográfico en alta resolución con presencia de marca"]'::jsonb,
    'A convenir (Espacio de Alto Impacto)',
    false,
    2
),
(
    'plata',
    'SPONSOR PLATA',
    'Exposición continua y asociación deportiva regional',
    'Babero frontal inferior + Laterales de defensa',
    'Hombros y costados de piernas en buzo oficial',
    'Agradecimientos en publicaciones post-carrera e historias destacadas',
    '["Visibilidad constante en competencias y entrenamientos", "Asociación directa a los valores deportivos de superación y juventud", "Logo visible en indumentaria de entrenamiento y podios", "Agradecimiento formal a fin de temporada y reporte fotográfico"]'::jsonb,
    'A convenir (Excelente relación inversión / retorno)',
    false,
    3
),
(
    'bronce',
    'SPONSOR BRONCE',
    'Acompañamiento clave para empresas y comercios',
    'Protectores de chasis y zonas perimetrales del kart',
    'Gorra oficial o antebrazo en indumentaria',
    'Menciones periódicas en Instagram y agradecimientos en carreras',
    '["Presencia en el kart en todas las fechas del certamen", "Reconocimiento en redes sociales oficiales de Ciro Mizawak", "Certificado oficial de empresa patrocinadora para exhibir en sede", "Suma de valor a la comunidad automovilística de Entre Ríos"]'::jsonb,
    'A convenir (Accesible y adaptable)',
    false,
    4
),
(
    'colaborador',
    'SPONSOR COLABORADOR',
    'Apoyo logístico, técnico, servicios o canje',
    'Ubicación en soporte de chasis o casilla de asistencia',
    'Indumentaria de entrenamiento y gorra',
    'Mención y agradecimiento en redes por el soporte brindado',
    '["Posibilidad de patrocinio mediante canje de servicios, combustible o repuestos", "Mención en placa de colaboradores y sponsors del proyecto", "Asociación de marca con el talento joven de la provincia"]'::jsonb,
    'Servicios, insumos o monto voluntario a convenir',
    false,
    5
)
on conflict (id) do nothing;

-- 7. ÍNDICE ÚNICO Y SEED DE GALERÍA OFICIAL (43 fotografías reales en gallery_photos.image_url)
create unique index if not exists idx_gallery_photos_image_url on public.gallery_photos(image_url);

insert into public.gallery_photos (title, category, category_label, image_url, circuit, date_or_year, description)
values
('Atacando el piano con el #38', 'competencia', 'En competencia', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.33_ae088fb7.jpeg', 'Karting Entrerriano', 'Asfalto', 'Ciro trazando la cuerda interna sobre el piano liderando el pelotón en plena carrera.'),
('Velocidad pura en barrido lateral', 'competencia', 'En competencia', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.36_b07998ff.jpeg', 'Karting Entrerriano', 'Asfalto', 'Toma lateral en movimiento del karting #38 con máxima exposición de pontones y dorsal.'),
('Duelo bajo lluvia intensa', 'competencia', 'En competencia', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.49_7c1e3552.jpeg', 'Karting Entrerriano', 'Fecha con lluvia', 'Control total en pista mojada defendiendo la posición entre el spray de agua.'),
('Lucha rueda a rueda en curva', 'competencia', 'En competencia', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.51_104c203f.jpeg', 'Karting Entrerriano', 'Asfalto', 'Maniobra ajustada por el interno defendiendo el lugar frente a un rival directo.'),
('En el vértice frente a los neumáticos', 'competencia', 'En competencia', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.17.00_f802cef6.jpeg', 'Karting Entrerriano', 'Asfalto', 'Trazada limpia y agresiva con el chasis #38 bajo el sol de la tarde.'),
('Liderando el duelo en recta', 'competencia', 'En competencia', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.17.03_ae1533e7.jpeg', 'Karting Entrerriano', 'Asfalto', 'Ciro sosteniendo el liderazgo con la succión de su perseguidor inmediato.'),
('Acelerando sobre la recta principal', 'competencia', 'En competencia', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.17.12_b5852c8b.jpeg', 'Karting Entrerriano', 'Asfalto', 'Toma dinámica angular con el kart #38 buscando cada décima.'),
('Saliendo del viraje con precisión', 'competencia', 'En competencia', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.34_e2cf9f22.jpeg', 'Karting Entrerriano', 'Asfalto', 'Perfil tres cuartos delantero en plena aceleración.'),
('Mirada fija en el próximo ápice', 'competencia', 'En competencia', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.37_c4781f33.jpeg', 'Karting Entrerriano', 'Asfalto', 'Vista frontal de la trompa y el casco en plena salida de curva.'),
('Al límite en la chicana', 'competencia', 'En competencia', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.46_7bedd615.jpeg', 'Karting Entrerriano', 'Asfalto', 'Máxima concentración pasando milimétricamente junto al cono demarcatorio.'),
('Velocidad sostenida en el parcial rápido', 'competencia', 'En competencia', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.35_cbf07394.jpeg', 'Karting Entrerriano', 'Asfalto', 'Plano bajo en movimiento destacando el lateral completo del karting #38.'),
('Ritmo constante en pista', 'competencia', 'En competencia', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.35__1__6568a09f.jpeg', 'Karting Entrerriano', 'Asfalto', 'Perfil completo del piloto y la unidad #38 en sector de media velocidad.'),
('En el corazón de la recta', 'competencia', 'En competencia', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.43_664bd188.jpeg', 'Karting Entrerriano', 'Asfalto', 'Panorámica del #38 rodando sobre las líneas de partida en la tarde.'),
('Primer triunfo en Karting Río Paraná', 'podios', 'Podios y victorias', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.21_81b85520.jpeg', 'Karting Río Paraná', 'Inicios en competencia', 'Ciro en lo más alto del podio levantando el trofeo de su histórico primer triunfo.'),
('Victoria en Victoria Auto Club', 'podios', 'Podios y victorias', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.31_957f433b.jpeg', 'Victoria Autoclub', 'Triunfo oficial', 'Festejo con el número 1 en alto al mando del kart #138 frente al público victoriano.'),
('Primera copa junto a papá', 'podios', 'Podios y victorias', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.05_afffd935.jpeg', 'Circuitos de Entre Ríos', 'Primeros años', 'Un recuerdo inolvidable celebrando el trofeo con el mismo buzo rojo y azul.'),
('Grilla en Concepción del Uruguay', 'kart', 'En el kart', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.45__1__0eeb4c25.jpeg', 'Concepción del Uruguay', 'Campeonato Entrerriano', 'Alineado en su cajón de partida listo para largar la final.'),
('Frente a frente en línea de largada', 'kart', 'En el kart', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.47_f29a2fc4.jpeg', 'Karting Entrerriano', 'Pre-grilla', 'Toma frontal perfecta del karting #38 minutos antes del semáforo verde.'),
('Saliendo por calle de boxes', 'kart', 'En el kart', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.38__1__a9eead0c.jpeg', 'Calle de boxes', 'Actividad oficial', 'Ingreso a pista con el casco y la cámara onboard lista para registrar la vuelta.'),
('Esperando el turno en parque cerrado', 'kart', 'En el kart', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.17.09_e5fb4628.jpeg', 'Pre-grilla', 'Karting Entrerriano', 'En fila detrás de sus rivales segundos antes de salir a pista.'),
('En parque cerrado sobre el carro', 'kart', 'En el kart', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.38_06802838.jpeg', 'Boxes y balanza', 'Revisión técnica', 'Ciro reposando sobre la unidad #38 en la zona de balanza y técnica.'),
('Listo bajo la carpa de boxes', 'kart', 'En el kart', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.17.14_8adf30e0.jpeg', 'Boxes y Paddock', 'Jornada de carrera', 'El karting #38 con su estética negra y roja listo para salir a entrenar.'),
('Primeros kilómetros con el #26', 'kart', 'En el kart', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.09_cde8f5f0.jpeg', 'Circuitos Entrerrianos', 'Categoría Escuela', 'Una de sus primeras experiencias al volante de un karting propio.'),
('Pulgar arriba arriba del #26', 'kart', 'En el kart', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.30_1218dcff.jpeg', 'Circuitos Entrerrianos', 'Etapa formativa', 'La sonrisa de siempre antes de salir a girar con casco y buzo.'),
('El primer karting en casa (#46)', 'kart', 'En el kart', '/assets/aistudio/IMG_20240319_180830_355.jpg_810f3dac.jpeg', 'Paraná, Entre Ríos', 'Infancia', 'Desde muy chico probando la posición de manejo y soñando con las pistas.'),
('Últimas indicaciones en la grilla', 'equipo', 'Equipo y preparación', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.17.11_bbf16505.jpeg', 'Grilla de partida', 'Karting Entrerriano', 'Charla técnica de estrategia antes de bajar la visera y acelerar.'),
('Estrategia en familia antes de largar', 'equipo', 'Equipo y preparación', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.40_99694cdd.jpeg', 'Grilla de partida', 'Karting Entrerriano', 'Acompañamiento constante en cada cajón de largada junto a su papá.'),
('Trabajo en equipo en la línea de partida', 'equipo', 'Equipo y preparación', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.44_f8155dc7.jpeg', 'Grilla de partida', 'Karting Entrerriano', 'Últimos ajustes y concentración compartida antes de la vuelta previa.'),
('Concentración y ajuste del casco', 'equipo', 'Equipo y preparación', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.45_3ca057b1.jpeg', 'Boxes y Paddock', 'Pre-salida', 'El ritual de abrochar el casco y enfocarse únicamente en la carrera.'),
('Enfoque previo a la competencia', 'equipo', 'Equipo y preparación', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.52_140b3897.jpeg', 'Boxes y Paddock', 'Karting Entrerriano', 'Con el buzo Sparco oficial y el casco personalizado antes de salir a girar.'),
('Detalles del casco y visor iridiscente', 'equipo', 'Equipo y preparación', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.55_7f53a1db.jpeg', 'Boxes y Paddock', 'Equipamiento oficial', 'Identidad propia en el casco con diseño rojo, blanco y plata junto a cámara onboard.'),
('Arte lateral del casco oficial', 'equipo', 'Equipo y preparación', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.58_1c8d7bdd.jpeg', 'Boxes y Paddock', 'Equipamiento oficial', 'Primer plano del diseño personalizado que identifica a Ciro en cada pista.'),
('Colocándose los guantes en el box', 'equipo', 'Equipo y preparación', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.17.16_e1cae0fb.jpeg', 'Boxes', 'Preparación', 'Indumentaria completa lista para salir a pista.'),
('Momento de calma en el paddock', 'equipo', 'Equipo y preparación', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.39_442a4fa3.jpeg', 'Boxes y Paddock', 'Karting Entrerriano', 'Analizando la pista entre tandas de entrenamiento y clasificación.'),
('En silencio antes de salir a clasificar', 'equipo', 'Equipo y preparación', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.17.05_dba2d339.jpeg', 'Boxes y Paddock', 'Karting Entrerriano', 'Descanso breve y mentalización junto a la trompa del #38.'),
('Abrazo al finalizar la carrera', 'momentos', 'Momentos especiales', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.41_e4c03008.jpeg', 'Parque cerrado', 'Karting Entrerriano', 'La emoción compartida con su equipo y familia al bajar del karting.'),
('Respeto y camaradería en pista', 'momentos', 'Momentos especiales', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.42_afb569e7.jpeg', 'Boxes y Paddock', 'Valores del deporte', 'Saludo entre competidores tras una gran batalla en pista.'),
('El primer buzo de competición', 'momentos', 'Momentos especiales', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.48_ba4482d9.jpeg', 'Paraná, Entre Ríos', 'Infancia', 'Cuando el sueño todavía era grande para el cuerpo, pero la pasión ya era total.'),
('Acompañando a papá en pista (#48)', 'momentos', 'Momentos especiales', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.17_0ab9cdda.jpeg', 'Autódromo', 'Desde muy pequeño', 'Dando sus primeras vueltas arriba del karting de su papá Gustavo.'),
('Mismos colores, misma pasión', 'momentos', 'Momentos especiales', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.15_5a743a62.jpeg', 'Boxes', 'Infancia', 'Un fin de semana cualquiera de carreras compartiendo el buzo junto a su papá.'),
('Selfie en la carpa de boxes', 'momentos', 'Momentos especiales', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.27_cf69fe68.jpeg', 'Boxes', 'Infancia', 'Momentos de familia que construyeron el vínculo inquebrantable con el automovilismo.'),
('Tardes de entrenamiento en Nahuel Kart', 'momentos', 'Momentos especiales', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.16.24_d9341be9.jpeg', 'Nahuel Kart', 'Primeras prácticas', 'Junto al kart #16 dando los primeros giros al atardecer.'),
('Dando los primeros pasos con el buzo puesto', 'momentos', 'Momentos especiales', '/assets/aistudio/WhatsApp_Image_2026-12-23_at_17.15.59_9bab5780.jpeg', 'Circuitos Entrerrianos', 'Infancia', 'La pasión que nació desde la infancia y hoy sigue creciendo en cada fecha.')
on conflict (image_url) do nothing;

