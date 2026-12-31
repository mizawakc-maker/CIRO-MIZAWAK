import React, { useState, useEffect } from 'react';
import { 
  Trophy, Eye, Share2, Award, Users, Check, ArrowRight, 
  Sparkles, ExternalLink, ShieldCheck, Download, Info, Tag
} from 'lucide-react';
import { SPONSORSHIP_TIERS, SponsorshipTier, KART_SPACES, KartSpaceSpot } from '../data/pilotData';
import { fetchSponsorshipTiers, fetchKartSpaces } from '../lib/supabase';
import { IMAGES } from '../assets/images';

interface SponsorshipSectionProps {
  onSelectTier: (tierName: string) => void;
  onOpenDossierModal: () => void;
  onOpenAdmin?: () => void;
  refreshTrigger?: number;
}

export const SponsorshipSection: React.FC<SponsorshipSectionProps> = ({ 
  onSelectTier, 
  onOpenDossierModal,
  onOpenAdmin,
  refreshTrigger = 0,
}) => {
  const [tiers, setTiers] = useState<SponsorshipTier[]>(SPONSORSHIP_TIERS);
  const [kartSpaces, setKartSpaces] = useState<KartSpaceSpot[]>(KART_SPACES);
  const [selectedTier, setSelectedTier] = useState<SponsorshipTier>(SPONSORSHIP_TIERS[0]);
  const [activeKartView, setActiveKartView] = useState<'frontal' | 'lateral' | 'indumentaria'>('frontal');
  const [activeHotspot, setActiveHotspot] = useState<KartSpaceSpot | null>(KART_SPACES[0]);

  // Load tiers & kart spaces dynamically
  useEffect(() => {
    fetchSponsorshipTiers().then(res => {
      if (res.data && res.data.length > 0) {
        setTiers(res.data);
      }
    });

    fetchKartSpaces().then(res => {
      if (res.data && res.data.length > 0) {
        setKartSpaces(res.data);
        // keep activeHotspot in sync
        const found = res.data.find(s => s.id === activeHotspot?.id) || res.data[0];
        setActiveHotspot(found);
      }
    });
  }, [refreshTrigger]);

  const handleSelectTierForForm = (tier: SponsorshipTier) => {
    onSelectTier(tier.name);
    const contactSection = document.querySelector('#contacto');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="sponsors" className="py-24 bg-[#07080B] relative border-t-2 border-red-600/40">
      {/* Decorative background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-red-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-red-500 bg-red-950/40 border border-red-900/50 px-3 py-1 rounded-sm mb-4">
            <Trophy className="w-3.5 h-3.5 text-red-500" />
            OPORTUNIDAD COMERCIAL & PROPUESTA DE PATROCINIO
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black italic uppercase tracking-tight text-white font-racing leading-[0.9]">
            TU MARCA TAMBIÉN PUEDE SER <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-600 to-amber-500">
              PARTE DE ESTA CARRERA.
            </span>
          </h2>

          <p className="mt-5 text-neutral-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            Sumá a tu empresa a un proyecto deportivo serio, profesional y en pleno ascenso. Asociá tu marca a valores de superación, disciplina y velocidad con un retorno directo en visibilidad provincial y digital.
          </p>

          {/* Quick Action Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onOpenDossierModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xs border border-white/15 text-xs font-bold uppercase tracking-wider font-racing transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 text-red-500" />
              Ver Dossier Publicitario Digital
            </button>
          </div>
        </div>

        {/* 5 Core Sponsorship Benefits Pillars */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl sm:text-2xl font-bold uppercase text-white font-racing tracking-wide flex items-center gap-2">
              <span className="w-3 h-3 bg-red-600 rounded-full inline-block" />
              ¿POR QUÉ ACOMPAÑAR ESTE PROYECTO DEPORTIVO?
            </h3>
            <span className="text-xs font-mono text-neutral-500 hidden sm:inline">
              5 BENEFICIOS CLAVE PARA SPONSORS
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {/* Benefit 1 */}
            <div className="p-6 bg-gradient-to-b from-neutral-900 to-[#0e1017] border border-white/10 rounded-sm hover:border-red-600/50 transition-all group">
              <div className="w-10 h-10 rounded-sm bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-500 mb-4 group-hover:scale-110 transition-transform">
                <Eye className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-white uppercase font-racing text-lg mb-2">
                1. Visibilidad de Marca
              </h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Presencia de tu empresa en el karting, indumentaria, elementos deportivos y material promocional según el acuerdo comercial establecido.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="p-6 bg-gradient-to-b from-neutral-900 to-[#0e1017] border border-white/10 rounded-sm hover:border-red-600/50 transition-all group">
              <div className="w-10 h-10 rounded-sm bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 mb-4 group-hover:scale-110 transition-transform">
                <Trophy className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-white uppercase font-racing text-lg mb-2">
                2. Exposición en Carreras
              </h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Impacto presencial durante las fechas del campeonato entrerriano, entrenamientos oficiales y coberturas del automovilismo provincial.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="p-6 bg-gradient-to-b from-neutral-900 to-[#0e1017] border border-white/10 rounded-sm hover:border-red-600/50 transition-all group">
              <div className="w-10 h-10 rounded-sm bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500 mb-4 group-hover:scale-110 transition-transform">
                <Share2 className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-white uppercase font-racing text-lg mb-2">
                3. Contenido Digital
              </h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Aparición periódica en publicaciones, reels, fotografías profesionales y videos en redes sociales, etiquetando a tu cuenta corporativa.
              </p>
            </div>

            {/* Benefit 4 */}
            <div className="p-6 bg-gradient-to-b from-neutral-900 to-[#0e1017] border border-white/10 rounded-sm hover:border-red-600/50 transition-all group">
              <div className="w-10 h-10 rounded-sm bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 mb-4 group-hover:scale-110 transition-transform">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-white uppercase font-racing text-lg mb-2">
                4. Asociación a Valores
              </h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Vincular tu marca con el esfuerzo, la disciplina, la perseverancia, el juego limpio, el trabajo en equipo y la pasión por el deporte.
              </p>
            </div>

            {/* Benefit 5 */}
            <div className="p-6 bg-gradient-to-b from-neutral-900 to-[#0e1017] border border-white/10 rounded-sm hover:border-red-600/50 transition-all group">
              <div className="w-10 h-10 rounded-sm bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-500 mb-4 group-hover:scale-110 transition-transform">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-white uppercase font-racing text-lg mb-2">
                5. Vínculo Regional
              </h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Llegada directa a un público apasionado del automovilismo, familias, comercios e industrias de Paraná y toda la provincia de Entre Ríos.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Commercial Mockup of Kart & Racing Gear */}
        <div className="mb-20 bg-neutral-900/80 border border-white/10 rounded-sm p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-8">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-xs">
                  MOCKUP COMERCIAL INTERACTIVO
                </span>
                <span className="text-xs font-mono text-neutral-400">
                  (Espacios disponibles para futuros patrocinadores)
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold uppercase text-white font-racing mt-1">
                MAPA VISUAL DE ESPACIOS PUBLICITARIOS
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 mt-1 max-w-2xl">
                Hacé clic en los puntos interactivos para conocer la ubicación, el nivel correspondiente y el retorno de visibilidad de cada espacio en el karting y la indumentaria.
              </p>
            </div>

            {/* View switcher tabs */}
            <div className="flex items-center gap-1 p-1 bg-black/60 rounded-sm border border-white/10">
              <button
                onClick={() => setActiveKartView('frontal')}
                className={`px-3 py-1.5 text-xs font-bold uppercase font-racing transition-colors rounded-xs cursor-pointer ${
                  activeKartView === 'frontal'
                    ? 'bg-red-600 text-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                Vista Frontal
              </button>
              <button
                onClick={() => setActiveKartView('lateral')}
                className={`px-3 py-1.5 text-xs font-bold uppercase font-racing transition-colors rounded-xs cursor-pointer ${
                  activeKartView === 'lateral'
                    ? 'bg-red-600 text-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                Vista Lateral
              </button>
              <button
                onClick={() => setActiveKartView('indumentaria')}
                className={`px-3 py-1.5 text-xs font-bold uppercase font-racing transition-colors rounded-xs cursor-pointer ${
                  activeKartView === 'indumentaria'
                    ? 'bg-red-600 text-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                Indumentaria & Casco
              </button>
            </div>
          </div>

          {/* Interactive Canvas Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Visual Canvas with Hotspots */}
            <div className="lg:col-span-8 relative rounded-sm overflow-hidden bg-black border border-white/10 min-h-[340px] sm:min-h-[420px] flex items-center justify-center">
              {/* Background image based on selected view */}
              <img
                src={
                  activeKartView === 'frontal'
                    ? IMAGES.frontal
                    : activeKartView === 'lateral'
                    ? IMAGES.trackAction
                    : IMAGES.indumentaria
                }
                alt="Diagrama comercial de espacios publicitarios en el karting #38 e indumentaria"
                className={`w-full h-full max-h-[460px] object-cover filter brightness-[0.68] contrast-[1.08] ${
                  activeKartView === 'indumentaria' ? 'object-top' : 'object-center'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/50" />

              {/* Angle watermark */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-white bg-black/70 px-2.5 py-1 border border-white/20 rounded-xs uppercase">
                  {activeKartView === 'frontal' && 'VISTA FRONTAL (TROMPA / BABERO)'}
                  {activeKartView === 'lateral' && 'VISTA LATERAL (PONTORES / CHASIS)'}
                  {activeKartView === 'indumentaria' && 'VISTA INDUMENTARIA (BUZO / CASCO)'}
                </span>
              </div>

              {/* Hotspots with Availability Status */}
              {kartSpaces.filter(s => s.view === activeKartView).map((spot) => {
                const isActive = activeHotspot?.id === spot.id;
                const isAvailable = spot.availability === 'disponible';
                const isReserved = spot.availability === 'reservado';
                const isOccupied = spot.availability === 'ocupado';

                return (
                  <button
                    key={spot.id}
                    onClick={() => setActiveHotspot(spot)}
                    style={{ left: `${spot.coordinates.x}%`, top: `${spot.coordinates.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer transition-transform duration-200 ${
                      isActive ? 'scale-125' : 'hover:scale-110'
                    }`}
                    aria-label={spot.name}
                  >
                    <span className="relative flex h-8 w-8 items-center justify-center">
                      <span
                        className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                          isAvailable ? 'bg-emerald-400' : isReserved ? 'bg-amber-400' : 'bg-red-500'
                        }`}
                      />
                      <span
                        className={`relative inline-flex rounded-full h-6 w-6 items-center justify-center font-racing font-bold text-xs text-white shadow-xl ${
                          isAvailable
                            ? 'bg-emerald-600 ring-2 ring-emerald-300'
                            : isReserved
                            ? 'bg-amber-600 ring-2 ring-amber-300'
                            : 'bg-red-700 ring-2 ring-red-400'
                        }`}
                      >
                        {isAvailable ? '✓' : isReserved ? '⏳' : '✕'}
                      </span>
                    </span>
                    <span className={`absolute left-1/2 -translate-x-1/2 top-9 whitespace-nowrap text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-xs border shadow-lg pointer-events-none ${
                      isAvailable ? 'bg-black/90 text-emerald-300 border-emerald-500/40' :
                      isReserved ? 'bg-black/90 text-amber-300 border-amber-500/40' :
                      'bg-black/90 text-red-300 border-red-500/40'
                    }`}>
                      {spot.name}
                      {spot.sponsorAssigned ? ` · ${spot.sponsorAssigned}` : ''}
                    </span>
                  </button>
                );
              })}

              <div className="absolute bottom-4 left-4 text-[11px] text-neutral-400 font-mono bg-black/70 px-3 py-1 rounded-xs border border-white/10 flex items-center gap-3">
                <span className="flex items-center gap-1 text-emerald-400"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" /> Disponible</span>
                <span className="flex items-center gap-1 text-amber-400"><span className="w-2 h-2 rounded-full bg-amber-500 inline-block" /> En Negociación</span>
                <span className="flex items-center gap-1 text-red-400"><span className="w-2 h-2 rounded-full bg-red-600 inline-block" /> Ocupado</span>
              </div>
            </div>

            {/* Hotspot details sidebar */}
            <div className="lg:col-span-4 bg-black/60 border border-white/10 p-6 rounded-sm flex flex-col justify-between min-h-[340px]">
              {activeHotspot ? (
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                    <span className="text-xs font-mono uppercase text-red-400">
                      ZONA SELECCIONADA
                    </span>
                    <span className={`text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded-xs border ${
                      activeHotspot.availability === 'disponible' ? 'bg-emerald-950 text-emerald-300 border-emerald-600' :
                      activeHotspot.availability === 'reservado' ? 'bg-amber-950 text-amber-300 border-amber-600' :
                      'bg-red-950 text-red-300 border-red-600'
                    }`}>
                      {activeHotspot.availability.toUpperCase()}
                    </span>
                  </div>

                  <h4 className="text-2xl font-bold uppercase text-white font-racing leading-tight">
                    {activeHotspot.name}
                  </h4>

                  {activeHotspot.sponsorAssigned && (
                    <div className="mt-2 p-2.5 bg-black/80 border border-red-600/40 rounded-xs text-xs font-mono">
                      <span className="text-neutral-500 block text-[10px] uppercase">Patrocinador Oficial Asignado:</span>
                      <span className="text-red-400 font-bold font-racing text-base">
                        {activeHotspot.sponsorAssigned}
                      </span>
                    </div>
                  )}

                  <div className="mt-4 space-y-3 text-xs">
                    <div>
                      <span className="text-neutral-500 block font-mono">Nivel de patrocinio:</span>
                      <span className="text-amber-400 font-bold font-racing text-base">
                        {activeHotspot.tier}
                      </span>
                    </div>

                    <div>
                      <span className="text-neutral-500 block font-mono">Dimensiones estimadas:</span>
                      <span className="text-white font-semibold">{activeHotspot.dimensions}</span>
                    </div>

                    <div>
                      <span className="text-neutral-500 block font-mono">Índice de visibilidad en fotos:</span>
                      <span className="text-emerald-400 font-bold font-mono">{activeHotspot.visibilityScore}</span>
                    </div>

                    <div className="pt-2">
                      <span className="text-neutral-500 block font-mono mb-1">Descripción de impacto:</span>
                      <p className="text-neutral-300 leading-relaxed bg-white/5 p-3 rounded-sm border border-white/5">
                        {activeHotspot.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10">
                    <button
                      onClick={() => onSelectTier(activeHotspot.tier)}
                      className={`w-full py-2.5 text-white text-xs font-black uppercase tracking-wider font-racing rounded-xs transition-colors cursor-pointer ${
                        activeHotspot.availability === 'disponible' 
                          ? 'bg-red-600 hover:bg-red-500' 
                          : 'bg-neutral-800 hover:bg-neutral-700'
                      }`}
                    >
                      {activeHotspot.availability === 'disponible' 
                        ? 'Consultar este Espacio para mi Marca' 
                        : 'Consultar Lista de Espera o Reemplazo'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-neutral-500 font-mono text-xs">
                  Hacé clic en cualquier indicador (+) sobre el kart para ver detalles técnicos de publicidad.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 5 Sponsorship Tiers Grid (Sponsor Principal, Oro, Plata, Bronce, Colaborador) */}
        <div className="mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold uppercase text-white font-racing">
                NIVELES DE PATROCINIO DISPONIBLES
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                Propuestas estructuradas adaptables al presupuesto y estrategia de cada empresa.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tiers.map((tier) => {
              const isSelected = selectedTier.id === tier.id;
              return (
                <div
                  key={tier.id}
                  className={`relative flex flex-col justify-between rounded-sm transition-all duration-300 p-6 sm:p-7 ${
                    tier.popular
                      ? 'bg-gradient-to-b from-[#181B26] via-[#12141F] to-[#0A0C13] border-2 border-red-600 shadow-2xl shadow-red-600/20 lg:-translate-y-2'
                      : 'bg-gradient-to-b from-neutral-900 via-[#10121A] to-neutral-950 border border-white/10 hover:border-white/30'
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-red-600 text-white font-racing uppercase italic font-black text-xs px-3 py-0.5 rounded-xs shadow-md">
                      MÁXIMA EXPOSICIÓN COMERCIAL
                    </div>
                  )}

                  <div>
                    {/* Header */}
                    <div className="border-b border-white/10 pb-4 mb-5">
                      <h4 className="text-2xl sm:text-3xl font-black italic uppercase text-white font-racing">
                        {tier.name}
                      </h4>
                      <p className="text-xs text-neutral-400 mt-1">
                        {tier.tagline}
                      </p>

                      {/* Investment amount field (from database / admin) */}
                      <div className="mt-4 pt-3 border-t border-white/5">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block mb-1">
                          Inversión sugerida:
                        </span>
                        <div className="text-sm font-bold text-amber-400 font-mono">
                          {tier.suggestedInvestment}
                        </div>
                        <span className="text-[10px] text-neutral-400 block mt-0.5">
                          *Ajustable según contrato y temporada
                        </span>
                      </div>
                    </div>

                    {/* Spaces breakdown */}
                    <div className="space-y-3 text-xs mb-6">
                      <div className="bg-white/5 p-3 rounded-sm">
                        <span className="text-neutral-400 block font-mono text-[10px] uppercase">
                          Ubicación en el Kart:
                        </span>
                        <span className="text-white font-semibold mt-0.5 block">
                          {tier.kartLocation}
                        </span>
                      </div>

                      <div className="bg-white/5 p-3 rounded-sm">
                        <span className="text-neutral-400 block font-mono text-[10px] uppercase">
                          Indumentaria & Buzo:
                        </span>
                        <span className="text-white font-semibold mt-0.5 block">
                          {tier.suitLocation}
                        </span>
                      </div>

                      <div className="bg-white/5 p-3 rounded-sm">
                        <span className="text-neutral-400 block font-mono text-[10px] uppercase">
                          Redes Sociales & Prensa:
                        </span>
                        <span className="text-neutral-300 mt-0.5 block">
                          {tier.socialExposure}
                        </span>
                      </div>
                    </div>

                    {/* Benefits List */}
                    <div className="mb-6">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block mb-2.5">
                        Beneficios incluidos:
                      </span>
                      <ul className="space-y-2 text-xs">
                        {tier.commercialBenefits.map((b, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-neutral-300">
                            <Check className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Tier CTA */}
                  <div className="pt-4 border-t border-white/10">
                    <button
                      onClick={() => handleSelectTierForForm(tier)}
                      className={`w-full py-3 text-xs font-black uppercase tracking-wider font-racing rounded-xs transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                        tier.popular
                          ? 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/30'
                          : 'bg-white/10 hover:bg-white/20 text-white'
                      }`}
                    >
                      Solicitar {tier.name}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Big Highlighted Conversion Banner */}
        <div className="p-8 sm:p-12 bg-gradient-to-r from-red-950/80 via-neutral-900 to-[#121520] border-2 border-red-600 rounded-sm shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-red-400 block mb-2">
              ACCIÓN INMEDIATA PARA EMPRESAS
            </span>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-black italic uppercase text-white font-racing leading-tight">
              ¿QUERÉS QUE TU LOGO ACELERE EN EL KARTING #38?
            </h3>
            <p className="text-neutral-300 text-sm sm:text-base mt-2">
              Contactate hoy mismo para coordinar una reunión, definir la ubicación estratégica de tu marca y armar una propuesta a medida de tu empresa.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row items-stretch gap-3">
            <a
              href="#contacto"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-black uppercase tracking-wider text-white bg-red-600 hover:bg-red-500 transition-all rounded-xs font-racing italic shadow-xl shadow-red-600/50 hover:scale-105"
            >
              QUIERO SER SPONSOR DE CIRO
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
