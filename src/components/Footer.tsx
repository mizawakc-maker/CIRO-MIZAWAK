import React from 'react';
import { Flag, Instagram, MessageSquare, ArrowUp, Mail, MapPin } from 'lucide-react';
import { PILOT_PROFILE } from '../data/pilotData';

interface FooterProps {
  onOpenAdminDashboard?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdminDashboard }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050608] border-t border-white/10 pt-16 pb-12 text-neutral-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Creative Concept Callout Banner */}
        <div className="p-8 sm:p-10 bg-gradient-to-r from-red-950/40 via-neutral-900/60 to-neutral-950 border border-red-600/30 rounded-sm mb-12 text-center">
          <span className="text-[10px] font-mono uppercase tracking-widest text-red-500 font-bold block mb-2">
            CONCEPTO CREATIVO DEL PROYECTO
          </span>
          <p className="text-xl sm:text-2xl md:text-3xl font-black italic uppercase text-white font-racing tracking-wide max-w-4xl mx-auto leading-snug">
            &ldquo;{PILOT_PROFILE.creativeConcept}&rdquo;
          </p>
        </div>

        {/* Footer Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Driver identity */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-red-600 rounded-xs flex items-center justify-center font-racing font-black italic text-white text-base">
                #38
              </div>
              <span className="font-racing font-bold text-lg text-white uppercase italic tracking-tight">
                {PILOT_PROFILE.name}
              </span>
            </div>
            <p className="text-neutral-400 text-xs leading-relaxed">
              Piloto oficial de karting en la categoría Junior A del Campeonato Entrerriano de Karting. Proyecto formativo con proyección al automovilismo nacional.
            </p>
            <div className="text-[11px] font-mono text-neutral-500 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-red-500" />
              {PILOT_PROFILE.location}
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-white uppercase font-racing font-bold text-sm tracking-wider mb-3">
              NAVEGACIÓN RÁPIDA
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#inicio" className="hover:text-red-400 transition-colors">Inicio</a>
              </li>
              <li>
                <a href="#sobre-ciro" className="hover:text-red-400 transition-colors">Sobre Ciro</a>
              </li>
              <li>
                <a href="#trayectoria" className="hover:text-red-400 transition-colors">Trayectoria Deportiva</a>
              </li>
              <li>
                <a href="#logros" className="hover:text-red-400 transition-colors">Principales Logros</a>
              </li>
              <li>
                <a href="#proyecto-2027" className="hover:text-red-400 transition-colors">Proyecto Deportivo 2027</a>
              </li>
              <li>
                <a href="#sponsors" className="hover:text-red-400 transition-colors">Espacios y Patrocinio</a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-red-400 transition-colors">Galería de Fotos</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Sponsorship Spaces */}
          <div>
            <h4 className="text-white uppercase font-racing font-bold text-sm tracking-wider mb-3">
              ESPACIOS COMERCIALES
            </h4>
            <ul className="space-y-2 text-neutral-400">
              <li>Sponsor Principal (Trompa y pontones)</li>
              <li>Sponsor Oro (Alerón y buzo de carrera)</li>
              <li>Sponsor Plata (Laterales y defensas)</li>
              <li>Sponsor Bronce (Protectores perimetrales)</li>
              <li>Sponsor Colaborador / Canje técnico</li>
            </ul>
          </div>

          {/* Col 4: Direct Channels */}
          <div>
            <h4 className="text-white uppercase font-racing font-bold text-sm tracking-wider mb-3">
              CANALES OFICIALES
            </h4>
            <div className="space-y-2.5">
              <a
                href={PILOT_PROFILE.whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-green-400 transition-colors font-mono"
              >
                <MessageSquare className="w-4 h-4 text-green-500" />
                {PILOT_PROFILE.whatsappFormatted}
              </a>
              <a
                href={PILOT_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-pink-400 transition-colors font-mono"
              >
                <Instagram className="w-4 h-4 text-pink-500" />
                {PILOT_PROFILE.instagram}
              </a>
              <div className="flex items-center gap-2 font-mono text-neutral-400">
                <Mail className="w-4 h-4 text-red-500" />
                {PILOT_PROFILE.email}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar with return-to-top */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-neutral-500">
          <div>
            © {new Date().getFullYear()} CIRO MIZAWAK #38{' '}
            <button
              onClick={onOpenAdminDashboard}
              className="text-neutral-500 hover:text-neutral-400 cursor-default focus:outline-none"
              title="Ciro Mizawak #38"
            >
              ·
            </button>{' '}
            Todos los derechos reservados · Sitio Web Oficial y Dossier Comercial.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>VOLVER ARRIBA</span>
            <ArrowUp className="w-4 h-4 text-red-500" />
          </button>
        </div>
      </div>
    </footer>
  );
};
