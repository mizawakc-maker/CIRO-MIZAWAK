import React from 'react';
import { MessageSquare } from 'lucide-react';
import { PILOT_PROFILE } from '../data/pilotData';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center group">
      {/* Tooltip on hover */}
      <div className="hidden sm:block mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-neutral-900 text-white text-xs font-mono py-1.5 px-3 rounded-sm shadow-xl border border-white/10 pointer-events-none whitespace-nowrap">
        ¡Escribile a Ciro por WhatsApp!
      </div>

      <a
        href={PILOT_PROFILE.whatsappDirectUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative p-3.5 sm:p-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl shadow-emerald-600/40 hover:scale-110 transition-all duration-300 flex items-center justify-center cursor-pointer ring-4 ring-emerald-600/20"
        aria-label="Abrir WhatsApp para coordinar patrocinio"
      >
        <MessageSquare className="w-6 h-6 fill-current" />
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-red-500" />
        </span>
      </a>
    </div>
  );
};
