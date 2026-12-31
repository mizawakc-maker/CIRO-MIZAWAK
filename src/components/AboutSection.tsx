import React from 'react';
import { Award, Compass, Heart, Zap, CheckCircle2, ChevronRight } from 'lucide-react';
import { PILOT_PROFILE } from '../data/pilotData';
import { IMAGES } from '../assets/images';

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre-ciro" className="py-24 bg-[#0B0D13] relative border-t border-white/5">
      {/* Decorative kerb line */}
      <div className="absolute top-0 left-0 right-0 h-1 kerb-pattern opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-red-500 mb-2">
            <span className="w-8 h-[2px] bg-red-600 inline-block" />
            SECCIÓN 02 / PERFIL DEL PILOTO
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black italic uppercase tracking-tight text-white font-racing leading-none">
            MÁS QUE UNA PASIÓN, <span className="text-red-500">UN ESTILO DE VIDA.</span>
          </h2>
          <p className="mt-3 text-neutral-400 max-w-2xl text-base">
            Conocé los orígenes, los valores y el compromiso diario que impulsan a Ciro Mizawak en cada fin de semana de carrera.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Visual Asset Gallery */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="relative group overflow-hidden rounded-sm border border-white/10 shadow-2xl bg-neutral-900">
              <img
                src={IMAGES.paddock}
                alt="Ciro Mizawak recibiendo indicaciones en la grilla de partida"
                className="w-full h-80 sm:h-96 object-cover object-[50%_28%] group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] uppercase font-mono tracking-widest text-red-400 bg-red-950/80 px-2 py-0.5 border border-red-800/60 rounded-xs">
                  TRABAJO EN GRILLA Y BOXES
                </span>
                <p className="text-sm font-semibold text-white mt-1">
                  Concentración, estrategia en familia y disciplina de equipo antes de cada largada.
                </p>
              </div>
            </div>

            {/* Real Archival Childhood Pair */}
            <div className="grid grid-cols-2 gap-3">
              <div className="relative overflow-hidden rounded-sm border border-white/10 bg-neutral-900 group aspect-[4/5]">
                <img
                  src={IMAGES.childhoodLap}
                  alt="Ciro de pequeño junto a su papá arriba del karting #48"
                  className="w-full h-full object-cover object-[55%_44%] group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-2.5 text-[10px] font-mono uppercase text-white/95 bg-black/65 px-2 py-0.5 rounded-xs">
                  Sus inicios
                </span>
              </div>
              <div className="relative overflow-hidden rounded-sm border border-white/10 bg-neutral-900 group aspect-[4/5]">
                <img
                  src={IMAGES.childhoodSuit}
                  alt="Ciro y su papá con buzos de competición en el paddock"
                  className="w-full h-full object-cover object-[50%_46%] group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-2.5 text-[10px] font-mono uppercase text-white/95 bg-black/65 px-2 py-0.5 rounded-xs">
                  Pasión familiar
                </span>
              </div>
            </div>

            {/* Sub-card with pilot stats badge */}
            <div className="p-5 bg-gradient-to-br from-neutral-900 to-[#12151f] border border-white/10 rounded-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
                <span className="text-xs uppercase font-mono text-neutral-400">FICHA TÉCNICA OFICIAL</span>
                <span className="text-xs font-black text-red-500 font-racing">#38 MIZAWAK</span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-neutral-500 block">Edad actual:</span>
                  <span className="text-white font-bold font-mono">14 Años</span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Inicio en pista:</span>
                  <span className="text-white font-bold font-mono">Desde los 4 años</span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Clubes formativos:</span>
                  <span className="text-white font-bold">Victoria Autoclub / Río Paraná</span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Categoría actual:</span>
                  <span className="text-red-400 font-bold">Junior A Entrerriano</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Story & Narrative from PDF */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="prose prose-invert max-w-none text-neutral-300 space-y-5 text-base sm:text-lg leading-relaxed">
              <p>
                <strong className="text-white font-semibold">Ciro tiene 14 años</strong> y su relación con el automovilismo comenzó desde muy pequeño. Acompaña a su papá a los autódromos desde que era bebé y encontró en el karting su verdadera pasión.
              </p>

              <p>
                Comenzó sus primeras experiencias deportivas en <span className="text-white font-semibold">Victoria Autoclub</span> y <span className="text-white font-semibold">Karting Río Paraná</span>, donde descubrió que su lugar estaba arriba de un karting, aprendiendo a dominar el chasis, las frenadas al límite y las trayectorias de sobrepaso.
              </p>

              <p>
                Actualmente compite en la prestigiosa categoría <strong className="text-red-400 font-semibold">Junior A del Karting Entrerriano</strong>, una categoría de gran nivel competitivo que representa una etapa fundamental en su formación deportiva hacia los máximos escalones del automovilismo.
              </p>
            </div>

            {/* Core Values Pillars */}
            <div className="pt-4">
              <h4 className="text-xs uppercase font-mono tracking-widest text-neutral-400 mb-4">
                PILONES FORMATIVOS Y DEPORTIVOS
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-white/5 border border-white/5 rounded-sm hover:border-red-600/40 transition-colors">
                  <Zap className="w-5 h-5 text-red-500 mb-2" />
                  <h5 className="font-bold text-white uppercase font-racing text-lg">Disciplina</h5>
                  <p className="text-xs text-neutral-400 mt-1">
                    Entrenamiento físico, técnico y psicológico continuo arriba y abajo de la pista.
                  </p>
                </div>

                <div className="p-4 bg-white/5 border border-white/5 rounded-sm hover:border-red-600/40 transition-colors">
                  <Compass className="w-5 h-5 text-amber-500 mb-2" />
                  <h5 className="font-bold text-white uppercase font-racing text-lg">Constancia</h5>
                  <p className="text-xs text-neutral-400 mt-1">
                    Más de 10 años ininterrumpidos de evolución, superando cada nuevo desafío reglamentario.
                  </p>
                </div>

                <div className="p-4 bg-white/5 border border-white/5 rounded-sm hover:border-red-600/40 transition-colors">
                  <Heart className="w-5 h-5 text-blue-500 mb-2" />
                  <h5 className="font-bold text-white uppercase font-racing text-lg">Pasión Pura</h5>
                  <p className="text-xs text-neutral-400 mt-1">
                    Legado familiar y vocación genuina: el automovilismo como forma de vida y superación.
                  </p>
                </div>
              </div>
            </div>

            {/* Callout quote */}
            <div className="pt-2 flex items-center justify-between border-t border-white/10">
              <span className="text-xs font-mono text-neutral-400">
                PROYECCIÓN: JUNIOR A ➔ AUTOMOVILISMO NACIONAL
              </span>
              <a
                href="#trayectoria"
                className="inline-flex items-center text-xs font-bold text-red-500 hover:text-red-400 uppercase tracking-wider font-racing"
              >
                Ver Trayectoria Completa <ChevronRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
