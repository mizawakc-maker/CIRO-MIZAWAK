import React, { useState } from 'react';
import { Trophy, MapPin, Award, CheckCircle, Eye, Calendar, Sparkles, X } from 'lucide-react';
import { VERIFIED_ACHIEVEMENTS, VerifiedAchievement } from '../data/pilotData';

export const AchievementsSection: React.FC = () => {
  const [activeModalAchievement, setActiveModalAchievement] = useState<VerifiedAchievement | null>(null);

  return (
    <section id="logros" className="py-24 bg-[#0B0D13] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-red-500 mb-2">
            <span className="w-8 h-[2px] bg-red-600 inline-block" />
            SECCIÓN 04 / PALMARÉS Y LOGROS DESTACADOS
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black italic uppercase tracking-tight text-white font-racing leading-none">
            PRINCIPALES <span className="text-red-500">LOGROS DEPORTIVOS</span>
          </h2>
          <p className="mt-3 text-neutral-400 max-w-2xl text-base">
            Estadísticas verificadas y triunfos emblemáticos que respaldan la calidad conductiva de Ciro en los circuitos más exigentes de la región.
          </p>
        </div>

        {/* Big Impact Statistics Numbers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="p-6 lg:p-8 bg-gradient-to-b from-neutral-900 via-[#12151E] to-neutral-950 border border-red-600/30 rounded-sm relative overflow-hidden group hover:border-red-500 transition-all shadow-xl flex flex-col min-w-0">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 rounded-full blur-2xl group-hover:bg-red-600/20 transition-all" />
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="text-[11px] lg:text-xs font-mono uppercase tracking-widest text-red-400">
                TEMPORADA 2025 EN ASFALTO
              </span>
              <Trophy className="w-5 h-5 lg:w-6 lg:h-6 text-red-500 shrink-0" />
            </div>
            <div className="min-h-[3.75rem] lg:min-h-[4.5rem] flex flex-wrap items-baseline gap-x-2.5 gap-y-0 leading-[0.95] font-black italic text-white font-racing tracking-tight">
              <span className="text-5xl md:text-5xl lg:text-6xl xl:text-7xl">3</span>
              <span className="text-red-500 text-3xl md:text-2xl lg:text-4xl xl:text-5xl">VICTORIAS</span>
            </div>
            <p className="text-sm text-neutral-300 mt-3 font-medium">
              Campeonato Entrerriano de Karting (Cat. 150 Promocional)
            </p>
            <p className="text-xs text-neutral-400 mt-1">
              Debut triunfal en asfalto y disputa palmo a palmo por la corona del certamen provincial.
            </p>
          </div>

          <div className="p-6 lg:p-8 bg-gradient-to-b from-neutral-900 via-[#12151E] to-neutral-950 border border-white/10 rounded-sm relative overflow-hidden group hover:border-white/30 transition-all shadow-xl flex flex-col min-w-0">
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="text-[11px] lg:text-xs font-mono uppercase tracking-widest text-neutral-400">
                CONSTANCIA EN EL PODIO
              </span>
              <Award className="w-5 h-5 lg:w-6 lg:h-6 text-amber-500 shrink-0" />
            </div>
            <div className="min-h-[3.75rem] lg:min-h-[4.5rem] flex flex-wrap items-baseline gap-x-2 gap-y-0 leading-[0.95] font-black italic text-white font-racing tracking-tight">
              <span className="text-4xl md:text-[2.1rem] lg:text-[2.6rem] xl:text-5xl">MÚLTIPLES</span>
              <span className="text-amber-500 text-2xl md:text-xl lg:text-2xl xl:text-3xl">PODIOS</span>
            </div>
            <p className="text-sm text-neutral-300 mt-3 font-medium">
              Presencia en el podio desde sus primeras competencias oficiales en 2017.
            </p>
            <p className="text-xs text-neutral-400 mt-1">
              Regularidad comprobada en tierra y asfalto en diferentes circuitos y condiciones climáticas.
            </p>
          </div>

          <div className="p-6 lg:p-8 bg-gradient-to-b from-neutral-900 via-[#12151E] to-neutral-950 border border-white/10 rounded-sm relative overflow-hidden group hover:border-white/30 transition-all shadow-xl flex flex-col min-w-0">
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="text-[11px] lg:text-xs font-mono uppercase tracking-widest text-neutral-400">
                VOCACIÓN TEMPRANA
              </span>
              <Sparkles className="w-5 h-5 lg:w-6 lg:h-6 text-blue-500 shrink-0" />
            </div>
            <div className="min-h-[3.75rem] lg:min-h-[4.5rem] flex flex-wrap items-baseline gap-x-2.5 gap-y-0 leading-[0.95] font-black italic text-white font-racing tracking-tight">
              <span className="text-5xl md:text-5xl lg:text-6xl xl:text-7xl">4</span>
              <span className="text-blue-500 text-3xl md:text-2xl lg:text-4xl xl:text-5xl">AÑOS</span>
            </div>
            <p className="text-sm text-neutral-300 mt-3 font-medium">
              Edad de debut arriba de un karting de competición.
            </p>
            <p className="text-xs text-neutral-400 mt-1">
              Más de una década de formación continua, reflejada en su madurez conductiva y disciplina.
            </p>
          </div>
        </div>

        {/* Gallery of Verified Triumphs */}
        <div className="mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold uppercase text-white font-racing">
                TRIUNFOS DESTACADOS EN CIRCUITOS OFICIALES
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                Carreras ganadas y verificadas por Ciro Mizawak en los principales escenarios de la provincia.
              </p>
            </div>
            <span className="text-xs font-mono text-neutral-500">
              5 ESCENARIOS EMBLEMÁTICOS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VERIFIED_ACHIEVEMENTS.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveModalAchievement(item)}
                className="group relative bg-neutral-900/90 border border-white/10 rounded-sm overflow-hidden hover:border-red-600 transition-all duration-300 shadow-xl cursor-pointer flex flex-col"
              >
                {/* Image container */}
                <div className="relative h-52 sm:h-56 overflow-hidden bg-neutral-950">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500 filter brightness-95 contrast-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                  
                  {/* Badge */}
                  <div className="absolute top-3 left-3 bg-red-600 text-white text-[11px] font-black font-racing uppercase tracking-wider px-2.5 py-1 rounded-xs shadow-md">
                    {item.badge}
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-neutral-300 font-mono">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-red-500" /> {item.location}
                    </span>
                    <span className="bg-black/60 px-2 py-0.5 rounded-sm border border-white/10">
                      {item.year}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xl font-bold uppercase text-white font-racing group-hover:text-red-400 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-neutral-400 font-mono mt-1">
                      {item.circuit}
                    </p>
                    <p className="text-xs text-neutral-300 mt-3 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-red-500 font-semibold group-hover:text-red-400">
                    <span className="font-racing uppercase tracking-wider">Ver Ficha de Carrera</span>
                    <Eye className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Achievement Detail Modal */}
      {activeModalAchievement && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#11141E] border border-white/20 rounded-sm max-w-lg w-full overflow-hidden shadow-2xl relative">
            <button
              onClick={() => setActiveModalAchievement(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/60 text-white rounded-full hover:bg-red-600 transition-colors"
              aria-label="Cerrar modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-64">
              <img
                src={activeModalAchievement.image}
                alt={activeModalAchievement.title}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#11141E] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="bg-red-600 text-white font-racing uppercase italic text-xs px-2.5 py-1 rounded-xs">
                  {activeModalAchievement.badge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white uppercase font-racing mt-2">
                  {activeModalAchievement.title}
                </h3>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3 text-xs font-mono border-b border-white/10 pb-4">
                <div>
                  <span className="text-neutral-500 block">Circuito:</span>
                  <span className="text-white font-bold">{activeModalAchievement.circuit}</span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Ubicación:</span>
                  <span className="text-white font-bold">{activeModalAchievement.location}</span>
                </div>
              </div>

              <p className="text-sm text-neutral-300 leading-relaxed">
                {activeModalAchievement.description}
              </p>

              <div className="pt-2">
                <button
                  onClick={() => setActiveModalAchievement(null)}
                  className="w-full py-2.5 bg-red-600 hover:bg-red-500 text-white text-xs font-extrabold uppercase tracking-wider font-racing rounded-xs transition-colors"
                >
                  Cerrar Ficha
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
