import React from 'react';
import { ChevronDown, Trophy, ArrowRight, ShieldCheck, MapPin, Gauge } from 'lucide-react';
import { PILOT_PROFILE } from '../data/pilotData';
import { IMAGES } from '../assets/images';

export const HeroSection: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Dynamic Background with Motorsport Hero Photography */}
      <div className="absolute inset-0 z-0">
        <img
          src={IMAGES.hero}
          alt="Ciro Mizawak compitiendo en pista a máxima velocidad con su karting #38"
          className="w-full h-full object-cover object-center filter brightness-[0.5] contrast-[1.1] scale-[1.02]"
        />
        {/* Dark Vignette & Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08090C] via-[#08090C]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08090C] via-[#08090C]/80 to-transparent" />
        {/* Subtle checkered overlay pattern */}
        <div className="absolute inset-0 opacity-[0.03] checkered-band pointer-events-none" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <div className="max-w-4xl">
          {/* Top telemetry pill strip - clean unboxed metadata with separators */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm font-mono text-neutral-400 mb-6 tracking-wider">
            <span className="flex items-center gap-1.5 text-red-500 font-bold uppercase">
              <span className="inline-block w-2 h-2 rounded-full bg-red-600 animate-ping" />
              TEMPORADA 2027
            </span>
            <span aria-hidden="true" className="text-neutral-600">/</span>
            <span className="text-white font-medium flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-red-500 inline" /> {PILOT_PROFILE.location.toUpperCase()}
            </span>
            <span aria-hidden="true" className="text-neutral-600">/</span>
            <span className="text-neutral-300">KART #38</span>
          </div>

          {/* Pilot Identity Badges */}
          <div className="inline-block bg-red-600/90 text-white font-racing uppercase italic font-black text-sm sm:text-base px-3 py-1 mb-4 tracking-widest rounded-xs border-l-4 border-white">
            PILOTO DE KARTING
          </div>

          {/* Main Name Heading */}
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black italic tracking-tighter text-white uppercase font-racing leading-[0.88] drop-shadow-2xl">
            CIRO <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-600 to-white">
              MIZAWAK
            </span>
          </h1>

          {/* Category & Championship Specification */}
          <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-3 sm:gap-5 text-sm sm:text-base font-semibold">
            <div className="flex items-center gap-2 text-neutral-200">
              <span className="text-neutral-500 uppercase text-xs tracking-wider">Categoría:</span>
              <span className="text-white font-extrabold uppercase bg-white/10 px-2.5 py-1 rounded-sm border border-white/10 font-racing tracking-wide">
                {PILOT_PROFILE.category}
              </span>
            </div>
            <div className="flex items-center gap-2 text-neutral-200">
              <span className="text-neutral-500 uppercase text-xs tracking-wider">Campeonato:</span>
              <span className="text-white font-bold uppercase font-racing tracking-wide text-red-400">
                {PILOT_PROFILE.championship}
              </span>
            </div>
          </div>

          {/* Prominent Quote from Ciro */}
          <div className="mt-8 sm:mt-10 p-5 sm:p-6 bg-black/60 backdrop-blur-md border-l-4 border-red-600 border-y border-r border-white/5 rounded-r-md max-w-3xl">
            <p className="text-lg sm:text-2xl font-bold italic text-white uppercase font-racing tracking-wide leading-relaxed">
              &ldquo;{PILOT_PROFILE.heroQuote}&rdquo;
            </p>
          </div>

          {/* Action CTAs */}
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              onClick={() => scrollTo('#sponsors')}
              className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-black uppercase tracking-wider text-white bg-red-600 hover:bg-red-500 transition-all rounded-xs shadow-xl shadow-red-600/40 hover:shadow-red-600/60 font-racing italic cursor-pointer"
            >
              <Trophy className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
              CONVERTITE EN SPONSOR
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </button>

            <button
              onClick={() => scrollTo('#sobre-ciro')}
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold uppercase tracking-wider text-neutral-200 bg-white/10 hover:bg-white/20 hover:text-white border border-white/15 transition-all rounded-xs font-racing italic cursor-pointer backdrop-blur-sm"
            >
              CONOCÉ MI HISTORIA
            </button>
          </div>

          {/* Fast telemetry data widgets */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 border-t border-white/10 pt-6">
            <div className="flex flex-col">
              <span className="text-[11px] text-neutral-400 font-mono uppercase tracking-wider flex items-center gap-1">
                <Gauge className="w-3.5 h-3.5 text-red-500" /> Edad
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-white font-racing">
                {PILOT_PROFILE.age} AÑOS
              </span>
              <span className="text-[11px] text-neutral-500">En pista desde los 4 años</span>
            </div>

            <div className="flex flex-col">
              <span className="text-[11px] text-neutral-400 font-mono uppercase tracking-wider flex items-center gap-1">
                <Trophy className="w-3.5 h-3.5 text-amber-500" /> Victorias 2025
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-white font-racing">
                3 TRIUNFOS
              </span>
              <span className="text-[11px] text-neutral-500">Karting Entrerriano</span>
            </div>

            <div className="flex flex-col">
              <span className="text-[11px] text-neutral-400 font-mono uppercase tracking-wider">
                División 2027
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-red-500 font-racing">
                JUNIOR A
              </span>
              <span className="text-[11px] text-neutral-500">Máximo nivel provincial</span>
            </div>

            <div className="flex flex-col">
              <span className="text-[11px] text-neutral-400 font-mono uppercase tracking-wider flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-500" /> Origen
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-white font-racing">
                PARANÁ
              </span>
              <span className="text-[11px] text-neutral-500">Entre Ríos, Argentina</span>
            </div>
          </div>
        </div>
      </div>

      {/* Down indicator */}
      <button
        onClick={() => scrollTo('#sobre-ciro')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-neutral-400 hover:text-white transition-colors flex flex-col items-center gap-1 cursor-pointer z-10"
        aria-label="Desplazar hacia abajo"
      >
        <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-500">DESLIZAR</span>
        <ChevronDown className="w-5 h-5 animate-bounce text-red-500" />
      </button>
    </section>
  );
};
