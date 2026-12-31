import React, { useState } from 'react';
import { 
  Phone, MessageSquare, Instagram, MapPin, Mail, Send, 
  CheckCircle2, Clock, ShieldCheck, ArrowRight, AlertCircle 
} from 'lucide-react';
import { PILOT_PROFILE } from '../data/pilotData';
import { createSponsorshipProposal } from '../lib/supabase';

interface ContactSectionProps {
  selectedTierFromSponsors?: string;
  onOpenDashboard?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ 
  selectedTierFromSponsors,
  onOpenDashboard 
}) => {
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [proposalType, setProposalType] = useState(
    selectedTierFromSponsors ? `Sponsor ${selectedTierFromSponsors}` : 'Sponsor Principal'
  );
  const [message, setMessage] = useState('');

  // Form submission state
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Update proposal type if prop changes
  React.useEffect(() => {
    if (selectedTierFromSponsors) {
      setProposalType(selectedTierFromSponsors);
    }
  }, [selectedTierFromSponsors]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim() || !company.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setErrorMsg('Por favor completá todos los campos obligatorios.');
      return;
    }

    // Email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMsg('Por favor ingresá una dirección de correo electrónico válida.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Save directly to Supabase / Local storage database
      const result = await createSponsorshipProposal({
        full_name: fullName.trim(),
        company: company.trim(),
        email: email.trim(),
        phone: phone.trim(),
        proposal_type: proposalType,
        message: message.trim(),
      });

      setIsSubmitting(false);
      if (result.success) {
        setSubmitted(true);
      } else {
        setErrorMsg(result.error || 'Ocurrió un error al registrar la propuesta. Por favor contactanos por WhatsApp.');
      }
    } catch (err: any) {
      setIsSubmitting(false);
      setErrorMsg('Error de conexión. Podés escribirnos directamente por WhatsApp.');
    }
  };

  const generateWhatsAppUrl = () => {
    const text = `Hola Ciro! Mi nombre es ${encodeURIComponent(fullName)} de la empresa ${encodeURIComponent(company)}. Te escribo interesado en la propuesta: ${encodeURIComponent(proposalType)}. Mensaje: ${encodeURIComponent(message)} (Mi tel: ${encodeURIComponent(phone)}, Email: ${encodeURIComponent(email)})`;
    return `https://wa.me/5493434651834?text=${text}`;
  };

  return (
    <section id="contacto" className="py-24 bg-[#07080B] relative border-t-2 border-red-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-red-500 mb-2">
            <span className="w-8 h-[2px] bg-red-600 inline-block" />
            SECCIÓN 08 / CONTACTO COMERCIAL
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black italic uppercase tracking-tight text-white font-racing leading-none">
            SUMATE A <span className="text-red-500">ESTE PROYECTO.</span>
          </h2>
          <p className="mt-4 text-neutral-300 max-w-2xl text-base sm:text-lg leading-relaxed">
            &ldquo;Cada carrera es una nueva oportunidad para crecer. Si querés acompañar mi proyecto deportivo y formar parte de este camino, me encantaría que nos pongamos en contacto.&rdquo;
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct channels & Real Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gradient-to-br from-neutral-900 to-[#121520] border border-white/10 p-6 sm:p-8 rounded-sm shadow-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-4">
                CANALES DE COMUNICACIÓN DIRECTA
              </span>

              <div className="space-y-4">
                {/* WhatsApp Link */}
                <a
                  href={PILOT_PROFILE.whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-emerald-950/30 border border-emerald-600/40 hover:border-emerald-500 hover:bg-emerald-950/50 rounded-sm transition-all group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-sm bg-emerald-600/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider block">
                        WhatsApp Directo
                      </span>
                      <span className="text-white font-mono font-bold text-base sm:text-lg">
                        {PILOT_PROFILE.whatsappFormatted}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-emerald-400 group-hover:translate-x-1 transition-transform" />
                </a>

                {/* Instagram Link */}
                <a
                  href={PILOT_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-pink-950/20 border border-pink-600/30 hover:border-pink-500 hover:bg-pink-950/40 rounded-sm transition-all group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-sm bg-pink-600/20 flex items-center justify-center text-pink-400 group-hover:scale-110 transition-transform">
                      <Instagram className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-pink-400 uppercase tracking-wider block">
                        Instagram Oficial
                      </span>
                      <span className="text-white font-mono font-bold text-base">
                        {PILOT_PROFILE.instagram}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-pink-400 group-hover:translate-x-1 transition-transform" />
                </a>

                {/* Email */}
                <div className="p-4 bg-white/5 border border-white/5 rounded-sm flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-sm bg-white/10 flex items-center justify-center text-neutral-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">
                      Correo Electrónico
                    </span>
                    <span className="text-neutral-200 font-mono text-xs sm:text-sm">
                      {PILOT_PROFILE.email}
                    </span>
                  </div>
                </div>

                {/* Location */}
                <div className="p-4 bg-white/5 border border-white/5 rounded-sm flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-sm bg-white/10 flex items-center justify-center text-red-500">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">
                      Base de Operaciones
                    </span>
                    <span className="text-white font-semibold text-xs sm:text-sm">
                      {PILOT_PROFILE.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Commercial Attention Note */}
            <div className="p-5 bg-black/60 border border-white/10 rounded-sm space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
                <Clock className="w-4 h-4" />
                RESPUESTA COMERCIAL GARANTIZADA
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Coordinamos reuniones presenciales en Paraná o virtuales con empresarios y departamentos de marketing para presentar el dossier completo y opciones de personalización de gráfica.
              </p>
            </div>
          </div>

          {/* Right Column: Complete Validated Form */}
          <div className="lg:col-span-7 bg-gradient-to-br from-[#10121A] to-[#0A0C13] border border-white/10 p-6 sm:p-8 rounded-sm shadow-2xl">
            {submitted ? (
              <div className="text-center py-10 space-y-5">
                <div className="w-16 h-16 bg-red-600/20 border-2 border-red-500 rounded-full flex items-center justify-center mx-auto text-red-500">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-black italic uppercase text-white font-racing">
                  ¡PROPUESTA ENVIADA Y REGISTRADA!
                </h3>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-950/80 border border-emerald-600/70 text-emerald-300 text-xs font-racing uppercase tracking-wider rounded-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Registrada exitosamente en el sistema oficial del equipo
                </div>
                <p className="text-neutral-300 text-sm max-w-md mx-auto leading-relaxed">
                  Muchas gracias <strong className="text-white">{fullName}</strong> de <strong className="text-white">{company}</strong>. Hemos recibido tu interés en <strong className="text-red-400">{proposalType}</strong> y nos pondremos en contacto a la brevedad.
                </p>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={generateWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider font-racing rounded-xs transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Enviar También por WhatsApp
                  </a>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setCompany('');
                      setEmail('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="px-5 py-3 text-xs text-neutral-400 hover:text-white uppercase font-racing"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="border-b border-white/10 pb-4 mb-4">
                  <h3 className="text-2xl font-bold uppercase text-white font-racing">
                    FORMULARIO DE PATROCINIO EMPRESARIAL
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1">
                    Completá tus datos para recibir la propuesta comercial y acordar los espacios de publicidad.
                  </p>
                </div>

                {errorMsg && (
                  <div className="p-3 bg-red-950/60 border border-red-800 text-red-200 text-xs flex items-center gap-2 rounded-xs">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-neutral-400 block mb-1">
                      Nombre y Apellido *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ej: Marcelo Gómez"
                      className="w-full bg-black/60 border border-white/15 px-3 py-2.5 text-xs text-white rounded-xs focus:border-red-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-neutral-400 block mb-1">
                      Empresa / Comercio / Marca *
                    </label>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Ej: Agropecuaria del Litoral"
                      className="w-full bg-black/60 border border-white/15 px-3 py-2.5 text-xs text-white rounded-xs focus:border-red-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-neutral-400 block mb-1">
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ejemplo@empresa.com"
                      className="w-full bg-black/60 border border-white/15 px-3 py-2.5 text-xs text-white rounded-xs focus:border-red-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-neutral-400 block mb-1">
                      Teléfono / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ej: 343 555-1234"
                      className="w-full bg-black/60 border border-white/15 px-3 py-2.5 text-xs text-white rounded-xs focus:border-red-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-neutral-400 block mb-1">
                    Tipo de Propuesta / Nivel de Interés *
                  </label>
                  <select
                    value={proposalType}
                    onChange={(e) => setProposalType(e.target.value)}
                    className="w-full bg-black/60 border border-white/15 px-3 py-2.5 text-xs text-white rounded-xs focus:border-red-500 focus:outline-none transition-colors font-medium"
                  >
                    <option value="SPONSOR PRINCIPAL">Sponsor Principal (Máxima presencia en kart y buzo)</option>
                    <option value="SPONSOR ORO">Sponsor Oro (Trompa, alerón y espalda)</option>
                    <option value="SPONSOR PLATA">Sponsor Plata (Babero frontal y mangas)</option>
                    <option value="SPONSOR BRONCE">Sponsor Bronce (Protectores y gorra)</option>
                    <option value="SPONSOR COLABORADOR">Sponsor Colaborador / Canje o Servicios</option>
                    <option value="CONSULTA GENERAL">Consulta general o reunión personalizada</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-neutral-400 block mb-1">
                    Mensaje o Comentarios *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Contanos sobre tu empresa, en qué espacios te gustaría tener presencia o qué dudas tenés..."
                    className="w-full bg-black/60 border border-white/15 px-3 py-2.5 text-xs text-white rounded-xs focus:border-red-500 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-red-600 hover:bg-red-500 disabled:bg-red-800 text-white font-black text-sm uppercase tracking-wider font-racing italic rounded-xs transition-all shadow-xl shadow-red-600/30 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>ENVIANDO PROPUESTA...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        ENVIAR PROPUESTA DE PATROCINIO
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[11px] text-neutral-500 text-center font-mono">
                  Tus datos se utilizarán exclusivamente para coordinar la propuesta comercial con Ciro Mizawak.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
