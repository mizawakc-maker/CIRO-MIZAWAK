import React from 'react';
import { Target, Flag, ArrowRight, CheckCircle2, ChevronRight, Gauge, Layers } from 'lucide-react';
import { PILOT_PROFILE } from '../data/pilotData';
import { IMAGES } from '../assets/images';

export const Project2027Section: React.FC = () => {
  const scrollToSponsors = () => {
    const el = document.querySelector('#sponsors');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="proyecto-2027" className="py-24 bg-[#08090C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-red-500 mb-2">
            <span className="w-8 h-[2px] bg-red-600 inline-block" />
            SECCIÓN 05 / VISIÓN DE FUTURO
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black italic uppercase tracking-tight text-white font-racing leading-none">
            EL PRÓXIMO <span className="text-red-500">DESAFÍO</span>
          </h2>
          <p className="mt-3 text-neutral-400 max-w-2xl text-base">
            El plan estratégico para consolidar la etapa en karting y proyectar el salto definitivo hacia los autos de competición nacional.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Official Project Statement */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 bg-gradient-to-br from-neutral-900 to-[#121520] border-l-4 border-red-600 border-y border-r border-white/10 rounded-r-sm shadow-2xl">
              <p className="text-neutral-200 text-base sm:text-lg leading-relaxed mb-5 font-normal">
                &ldquo;La categoría <strong className="text-white font-semibold">Junior A del Karting Entrerriano</strong> es una de las más competitivas de la provincia y representa una etapa fundamental en la formación de pilotos que sueñan con llegar al automovilismo nacional.&rdquo;
              </p>

              <p className="text-neutral-200 text-base sm:text-lg leading-relaxed mb-5 font-normal">
                &ldquo;<strong className="text-red-400 font-semibold">Mi sueño es poder competir en autos en el futuro.</strong> Para lograrlo, necesito seguir creciendo, aprendiendo y superándome en cada competencia.&rdquo;
              </p>

              <p className="text-neutral-200 text-base sm:text-lg leading-relaxed font-normal">
                &ldquo;<strong className="text-white font-semibold">Hoy quiero invitarte a formar parte de este camino.</strong> Tu empresa puede acompañar mi desarrollo deportivo y ser parte de cada desafío, cada carrera y cada nuevo objetivo.&rdquo;
              </p>
            </div>

            {/* Highlighted Quote Box */}
            <div className="p-5 bg-black/60 border border-red-600/30 rounded-sm">
              <span className="text-[10px] font-mono uppercase tracking-widest text-red-500 block mb-1">
                COMPROMISO DEPORTIVO
              </span>
              <p className="text-lg sm:text-xl font-extrabold italic text-white uppercase font-racing tracking-wide">
                &ldquo;{PILOT_PROFILE.project2027Quote}&rdquo;
              </p>
            </div>

            {/* Strategic Career Roadmap */}
            <div className="pt-4 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-red-500" />
                HOJA DE RUTA DEPORTIVA HACIA EL AUTOMOVILISMO
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 bg-white/5 border border-red-600/30 rounded-sm">
                  <span className="text-[10px] font-mono text-red-400 font-bold block mb-1">PASO 1 · ACTUAL</span>
                  <h5 className="font-bold text-white text-base font-racing uppercase">Junior A Karting</h5>
                  <p className="text-xs text-neutral-400 mt-1">
                    Consolidación técnica, reflejos y roce con los mejores talentos provinciales.
                  </p>
                </div>

                <div className="p-4 bg-white/5 border border-white/10 rounded-sm">
                  <span className="text-[10px] font-mono text-neutral-400 font-bold block mb-1">PASO 2 · PROYECTO 2027</span>
                  <h5 className="font-bold text-white text-base font-racing uppercase">Pruebas en Autos</h5>
                  <p className="text-xs text-neutral-400 mt-1">
                    Primeros ensayos en monoplazas y categorías de turismo de pista regional.
                  </p>
                </div>

                <div className="p-4 bg-white/5 border border-white/10 rounded-sm">
                  <span className="text-[10px] font-mono text-neutral-400 font-bold block mb-1">PASO 3 · META FINAL</span>
                  <h5 className="font-bold text-white text-base font-racing uppercase">Automovilismo Nacional</h5>
                  <p className="text-xs text-neutral-400 mt-1">
                    Inserción en certámenes nacionales con respaldo y retorno para sponsors.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={scrollToSponsors}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-red-600 hover:bg-red-500 text-white font-black text-sm uppercase tracking-wider font-racing italic rounded-xs shadow-lg shadow-red-600/30 transition-all cursor-pointer"
              >
                Acompañá el Proyecto Deportivo 2027
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: High Quality Kart Action Image */}
          <div className="lg:col-span-5">
            <div className="relative group overflow-hidden rounded-sm border-2 border-red-600/40 shadow-2xl bg-neutral-900">
              <img
                src={IMAGES.project2027}
                alt="Ciro Mizawak con su karting #38 atacando la pista en Junior A"
                className="w-full h-[460px] sm:h-[520px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              {/* Number and Location Overlay */}
              <div className="absolute top-4 right-4 bg-red-600 text-white font-racing font-black text-2xl italic px-3 py-1 shadow-lg">
                #38
              </div>

              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-300 bg-black/70 px-2.5 py-1 rounded-sm border border-white/10">
                  KARTING ENTRERRIANO · JUNIOR A
                </span>
                <h4 className="text-2xl font-bold uppercase text-white font-racing mt-2">
                  Construyendo el futuro vuelta a vuelta
                </h4>
                <p className="text-xs text-neutral-300 mt-1">
                  El respaldo de los sponsors permite contar con neumáticos nuevos, ensayos en banco y horas de pista esenciales para ganar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
