import React from 'react';
import { X, Printer, Download, Flag, Trophy, Check, Phone, Instagram, MapPin, Mail } from 'lucide-react';
import { PILOT_PROFILE, SPONSORSHIP_TIERS } from '../data/pilotData';

interface DossierModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DossierModal: React.FC<DossierModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md overflow-y-auto print:p-0 print:bg-white">
      <div className="bg-[#0B0D13] border border-white/20 rounded-sm max-w-4xl w-full max-h-[92vh] overflow-y-auto text-white shadow-2xl relative my-auto print:max-h-none print:border-none print:bg-white print:text-black">
        {/* Sticky action bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-neutral-900/95 backdrop-blur-md border-b border-white/10 print:hidden">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-red-600 rounded-full" />
            <span className="font-racing font-bold uppercase text-sm tracking-wider text-white">
              DOSSIER DE PATROCINIO COMERCIAL 2027
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white rounded-xs text-xs font-racing uppercase italic font-bold cursor-pointer transition-colors"
            >
              <Printer className="w-3.5 h-3.5" /> Imprimir / Guardar PDF
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-neutral-400 hover:text-white rounded-xs hover:bg-white/10"
              aria-label="Cerrar dossier"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dossier Body (Printable Deck Content) */}
        <div className="p-6 sm:p-10 space-y-8 print:p-4 print:text-black">
          {/* Header Banner */}
          <div className="border-b-2 border-red-600 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-block bg-red-600 text-white text-[11px] font-racing uppercase italic font-black px-2.5 py-0.5 mb-1.5">
                CARPETA DE PUBLICIDAD & SPONSORSHIP
              </div>
              <h2 className="text-3xl sm:text-5xl font-black italic uppercase font-racing tracking-tight text-white print:text-black">
                CIRO MIZAWAK #38
              </h2>
              <p className="text-xs sm:text-sm font-mono text-neutral-400 print:text-neutral-700">
                Piloto de Karting Entrerriano · Categoría Junior A · Paraná, Entre Ríos
              </p>
            </div>

            <div className="flex items-center gap-3 bg-white/5 print:bg-neutral-100 p-3 rounded-xs border border-white/10 print:border-neutral-300">
              <div className="w-12 h-12 bg-red-600 text-white font-black font-racing italic text-2xl flex items-center justify-center rounded-xs">
                #38
              </div>
              <div className="text-xs">
                <span className="font-bold block uppercase print:text-black">TEMPORADA 2027</span>
                <span className="text-neutral-400 print:text-neutral-600 font-mono">Junior A</span>
              </div>
            </div>
          </div>

          {/* Key Message & Value Proposition */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-3 text-sm text-neutral-300 print:text-neutral-800 leading-relaxed">
              <h3 className="text-xl font-bold uppercase text-white font-racing print:text-black">
                EL PROYECTO DEPORTIVO
              </h3>
              <p>
                Ciro Mizawak (14 años) compite en la categoría <strong className="text-white print:text-black">Junior A del Karting Entrerriano</strong>, el certamen provincial más competitivo y formador del litoral argentino.
              </p>
              <p>
                Tras una consagratoria temporada 2025 donde cosechó <strong className="text-red-400 print:text-red-700">3 victorias en asfalto</strong> y peleó el campeonato, el proyecto 2027 busca afianzar su liderazgo e iniciar las pruebas para el salto al automovilismo nacional.
              </p>
            </div>

            <div className="md:col-span-4 bg-gradient-to-br from-neutral-900 to-[#121520] print:bg-neutral-100 p-5 rounded-xs border border-white/10 print:border-neutral-300 text-center">
              <span className="text-[10px] font-mono uppercase text-red-500 font-bold block mb-1">
                CONCEPTO CENTRAL
              </span>
              <p className="text-sm font-bold italic font-racing uppercase print:text-black">
                &ldquo;{PILOT_PROFILE.creativeConcept}&rdquo;
              </p>
            </div>
          </div>

          {/* Key Numbers */}
          <div className="grid grid-cols-3 gap-3 text-center border-y border-white/10 print:border-neutral-300 py-4">
            <div>
              <span className="text-3xl sm:text-4xl font-black text-red-500 font-racing">3</span>
              <span className="text-[10px] font-mono block text-neutral-400 print:text-neutral-600 uppercase">Victorias 2025</span>
            </div>
            <div>
              <span className="text-3xl sm:text-4xl font-black text-white print:text-black font-racing">+10</span>
              <span className="text-[10px] font-mono block text-neutral-400 print:text-neutral-600 uppercase">Años en Pista (desde los 4)</span>
            </div>
            <div>
              <span className="text-3xl sm:text-4xl font-black text-amber-500 font-racing">Junior A</span>
              <span className="text-[10px] font-mono block text-neutral-400 print:text-neutral-600 uppercase">Categoría Actual</span>
            </div>
          </div>

          {/* Tiers Summary Table */}
          <div>
            <h3 className="text-xl font-bold uppercase text-white font-racing mb-4 print:text-black">
              RESUMEN DE ESPACIOS Y PROPUESTAS DE PATROCINIO
            </h3>

            <div className="space-y-3">
              {SPONSORSHIP_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className="p-4 bg-white/5 print:bg-neutral-50 rounded-xs border border-white/10 print:border-neutral-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="max-w-md">
                    <span className="font-racing uppercase font-black text-base text-white print:text-black flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-red-600 inline-block" />
                      {tier.name}
                    </span>
                    <p className="text-neutral-400 print:text-neutral-600 mt-0.5">
                      Kart: {tier.kartLocation} · Indumentaria: {tier.suitLocation}
                    </p>
                  </div>

                  <div className="text-right sm:text-right">
                    <span className="font-mono font-bold text-amber-400 print:text-black block">
                      {tier.suggestedInvestment}
                    </span>
                    <span className="text-[10px] text-neutral-500 print:text-neutral-600">
                      Incluye redes, fotos y prensa
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Block in Dossier */}
          <div className="border-t-2 border-red-600 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div>
              <span className="font-bold text-white uppercase font-racing text-base block print:text-black">
                EQUIPO COMERCIAL CIRO MIZAWAK #38
              </span>
              <span className="text-neutral-400 print:text-neutral-600 font-mono">
                Paraná, Entre Ríos, Argentina
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
              <span className="text-emerald-400 print:text-emerald-800 font-bold">
                WhatsApp: {PILOT_PROFILE.whatsappFormatted}
              </span>
              <span className="text-pink-400 print:text-pink-800 font-bold">
                IG: {PILOT_PROFILE.instagram}
              </span>
              <span className="text-neutral-300 print:text-neutral-700">
                {PILOT_PROFILE.email}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
