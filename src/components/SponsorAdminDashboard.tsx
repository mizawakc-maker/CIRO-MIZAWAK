import React, { useState, useEffect } from 'react';
import { 
  Trophy, Users, CheckCircle, Clock, Archive, MessageSquare, 
  Trash2, Download, RefreshCw, Database, ExternalLink, X, Search, Filter, Phone, Mail, Edit3, Save 
} from 'lucide-react';
import { 
  DbSponsorshipProposal, 
  fetchSponsorshipProposals, 
  updateSponsorshipProposal, 
  deleteSponsorshipProposal,
  getStoredSupabaseConfig 
} from '../lib/supabase';

interface SponsorAdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenDbSettings: () => void;
}

export const SponsorAdminDashboard: React.FC<SponsorAdminDashboardProps> = ({
  isOpen,
  onClose,
  onOpenDbSettings,
}) => {
  const [proposals, setProposals] = useState<DbSponsorshipProposal[]>([]);
  const [loading, setLoading] = useState(false);
  const [isLive, setIsLive] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [notesDraft, setNotesDraft] = useState('');

  const loadProposals = async () => {
    setLoading(true);
    const res = await fetchSponsorshipProposals();
    setProposals(res.data);
    setIsLive(res.isLive);
    setLoading(false);
  };

  useEffect(() => {
    if (isOpen) {
      loadProposals();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleStatusChange = async (id: string, newStatus: DbSponsorshipProposal['status']) => {
    await updateSponsorshipProposal(id, { status: newStatus });
    setProposals(prev => prev.map(p => p.id === id ? { ...p, status: newStatus } : p));
  };

  const handleSaveNotes = async (id: string) => {
    await updateSponsorshipProposal(id, { notes: notesDraft });
    setProposals(prev => prev.map(p => p.id === id ? { ...p, notes: notesDraft } : p));
    setEditingNotesId(null);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('¿Confirmás eliminar esta propuesta de patrocinio?')) {
      await deleteSponsorshipProposal(id);
      setProposals(prev => prev.filter(p => p.id !== id));
    }
  };

  const exportToCsv = () => {
    const headers = ['ID', 'Fecha', 'Nombre', 'Empresa', 'Email', 'Telefono', 'Propuesta', 'Estado', 'Mensaje', 'Notas'];
    const rows = proposals.map(p => [
      p.id,
      new Date(p.created_at).toLocaleDateString(),
      `"${p.full_name.replace(/"/g, '""')}"`,
      `"${p.company.replace(/"/g, '""')}"`,
      p.email,
      p.phone,
      `"${p.proposal_type.replace(/"/g, '""')}"`,
      p.status,
      `"${p.message.replace(/"/g, '""')}"`,
      `"${(p.notes || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `ciro_mizawak_sponsors_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filtered = proposals.filter(p => {
    const matchesFilter = statusFilter === 'todos' || p.status === statusFilter;
    const term = searchTerm.toLowerCase();
    const matchesSearch = 
      p.full_name.toLowerCase().includes(term) ||
      p.company.toLowerCase().includes(term) ||
      p.email.toLowerCase().includes(term) ||
      p.proposal_type.toLowerCase().includes(term);
    return matchesFilter && matchesSearch;
  });

  const countPending = proposals.filter(p => p.status === 'pendiente').length;
  const countInContact = proposals.filter(p => p.status === 'en_contacto').length;
  const countApproved = proposals.filter(p => p.status === 'aprobado').length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md">
      <div className="bg-[#0A0C13] border border-white/20 rounded-sm max-w-6xl w-full max-h-[94vh] flex flex-col shadow-2xl text-white overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-neutral-900 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-600 rounded-xs flex items-center justify-center font-racing font-black text-xl italic text-white shadow-md">
              #38
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-racing font-black text-xl uppercase italic tracking-wide text-white">
                  PANEL COMERCIAL DE PATROCINADORES
                </h3>
                <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-xs border ${
                  isLive 
                    ? 'bg-emerald-950/80 text-emerald-300 border-emerald-600' 
                    : 'bg-amber-950/80 text-amber-300 border-amber-600'
                }`}>
                  {isLive ? 'Supabase Conectado' : 'Modo Local Storage'}
                </span>
              </div>
              <p className="text-xs font-mono text-neutral-400">
                Gestión y seguimiento de empresas interesadas en patrocinar a Ciro Mizawak
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenDbSettings}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-mono rounded-xs border border-white/10 transition-colors cursor-pointer"
            >
              <Database className="w-3.5 h-3.5 text-emerald-400" />
              Configurar Supabase
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-neutral-400 hover:text-white rounded-xs hover:bg-white/10"
              aria-label="Cerrar panel"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-black/40 border-b border-white/10 font-mono text-xs">
          <div className="p-3 bg-white/5 rounded-xs border border-white/5">
            <span className="text-neutral-500 block">TOTAL SOLICITUDES</span>
            <span className="text-2xl font-bold font-racing text-white">{proposals.length}</span>
          </div>
          <div className="p-3 bg-white/5 rounded-xs border border-white/5">
            <span className="text-amber-500 block">PENDIENTES</span>
            <span className="text-2xl font-bold font-racing text-amber-400">{countPending}</span>
          </div>
          <div className="p-3 bg-white/5 rounded-xs border border-white/5">
            <span className="text-blue-500 block">EN CONTACTO</span>
            <span className="text-2xl font-bold font-racing text-blue-400">{countInContact}</span>
          </div>
          <div className="p-3 bg-white/5 rounded-xs border border-white/5">
            <span className="text-emerald-500 block">CERRADOS / SPONSOR</span>
            <span className="text-2xl font-bold font-racing text-emerald-400">{countApproved}</span>
          </div>
        </div>

        {/* Filters and search */}
        <div className="p-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-neutral-900/40">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-neutral-500 uppercase mr-1">Filtrar:</span>
            {['todos', 'pendiente', 'en_contacto', 'aprobado', 'archivado'].map(st => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1 rounded-xs text-xs font-racing uppercase tracking-wider transition-colors cursor-pointer ${
                  statusFilter === st 
                    ? 'bg-red-600 text-white font-bold' 
                    : 'bg-white/5 text-neutral-400 hover:text-white'
                }`}
              >
                {st === 'todos' ? 'Todos' : st === 'en_contacto' ? 'En Contacto' : st}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-2.5 top-2.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por empresa o nombre..."
                className="bg-black/70 border border-white/10 pl-8 pr-3 py-1.5 text-xs text-white rounded-xs focus:border-red-500 focus:outline-none w-48 sm:w-64"
              />
            </div>

            <button
              onClick={loadProposals}
              disabled={loading}
              className="p-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-xs border border-white/10 cursor-pointer"
              title="Refrescar lista"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>

            <button
              onClick={exportToCsv}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-racing uppercase italic font-bold rounded-xs cursor-pointer"
              title="Descargar listado en Excel / CSV"
            >
              <Download className="w-3.5 h-3.5" /> Exportar CSV
            </button>
          </div>
        </div>

        {/* Proposals List */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-neutral-500 font-mono text-xs">
              No se encontraron propuestas de patrocinio con los filtros seleccionados.
            </div>
          ) : (
            filtered.map((item) => {
              const waMessage = encodeURIComponent(
                `Hola ${item.full_name}, te contactamos desde el equipo de Ciro Mizawak #38 respecto a tu propuesta de patrocinio para "${item.company}" (${item.proposal_type}). ¿Coordinamos una reunión breve?`
              );
              const cleanPhone = item.phone.replace(/[^0-9]/g, '');
              const waUrl = `https://wa.me/${cleanPhone.startsWith('54') ? cleanPhone : '549' + cleanPhone}?text=${waMessage}`;

              return (
                <div
                  key={item.id}
                  className="bg-gradient-to-br from-neutral-900 to-[#10121A] border border-white/10 rounded-xs p-5 space-y-4 hover:border-white/25 transition-all shadow-lg"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="font-racing font-black text-xl uppercase tracking-wide text-white">
                        {item.company}
                      </span>
                      <span className="text-xs font-mono text-neutral-400">
                        ({item.full_name})
                      </span>
                      <span className="bg-red-950/80 text-red-400 border border-red-800/60 font-racing uppercase text-xs px-2 py-0.5 rounded-xs font-bold">
                        {item.proposal_type}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono text-neutral-500">
                        {new Date(item.created_at).toLocaleDateString()} · {new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      <select
                        value={item.status}
                        onChange={(e) => handleStatusChange(item.id, e.target.value as any)}
                        className={`text-xs font-racing uppercase font-bold px-2 py-1 rounded-xs border cursor-pointer ${
                          item.status === 'pendiente' ? 'bg-amber-950 border-amber-600 text-amber-300' :
                          item.status === 'en_contacto' ? 'bg-blue-950 border-blue-600 text-blue-300' :
                          item.status === 'aprobado' ? 'bg-emerald-950 border-emerald-600 text-emerald-300' :
                          'bg-neutral-800 border-neutral-600 text-neutral-400'
                        }`}
                      >
                        <option value="pendiente">Pendiente</option>
                        <option value="en_contacto">En Contacto</option>
                        <option value="aprobado">Aprobado / Cerrado</option>
                        <option value="archivado">Archivado</option>
                      </select>
                    </div>
                  </div>

                  {/* Body message */}
                  <div className="text-xs text-neutral-300 bg-black/40 p-3 rounded-xs border border-white/5 leading-relaxed">
                    <span className="text-[10px] font-mono uppercase text-neutral-500 block mb-1">Mensaje del interesado:</span>
                    {item.message}
                  </div>

                  {/* Contact details and action buttons */}
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono pt-1">
                    <div className="flex flex-wrap items-center gap-4 text-neutral-300">
                      <span className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-neutral-500" />
                        {item.phone}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-neutral-500" />
                        {item.email}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xs font-racing uppercase italic font-bold text-xs transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5" /> Responder WhatsApp
                      </a>

                      <a
                        href={`mailto:${item.email}?subject=Propuesta%20de%20Patrocinio%20Ciro%20Mizawak%20%2338&body=Hola%20${encodeURIComponent(item.full_name)},`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-xs font-racing uppercase italic font-bold text-xs transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" /> Enviar Correo
                      </a>

                      <button
                        onClick={() => {
                          setEditingNotesId(item.id);
                          setNotesDraft(item.notes || '');
                        }}
                        className="p-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-xs"
                        title="Notas de seguimiento"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-1.5 bg-red-950/60 hover:bg-red-800 text-red-300 rounded-xs"
                        title="Eliminar registro"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Notes editing block */}
                  {editingNotesId === item.id ? (
                    <div className="p-3 bg-neutral-900 border border-amber-500/40 rounded-xs space-y-2">
                      <span className="text-[10px] font-mono uppercase text-amber-400 block">Notas internas del equipo:</span>
                      <textarea
                        rows={2}
                        value={notesDraft}
                        onChange={(e) => setNotesDraft(e.target.value)}
                        placeholder="Ej: Se envió el dossier digital, reunión fijada para el 15/11..."
                        className="w-full bg-black border border-white/10 p-2 text-xs text-white rounded-xs focus:outline-none focus:border-amber-500 resize-none font-mono"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setEditingNotesId(null)}
                          className="px-3 py-1 text-xs text-neutral-400 hover:text-white"
                        >
                          Cancelar
                        </button>
                        <button
                          onClick={() => handleSaveNotes(item.id)}
                          className="inline-flex items-center gap-1 px-3 py-1 bg-amber-600 hover:bg-amber-500 text-white font-racing uppercase italic text-xs font-bold rounded-xs"
                        >
                          <Save className="w-3 h-3" /> Guardar Nota
                        </button>
                      </div>
                    </div>
                  ) : item.notes ? (
                    <div className="text-xs font-mono bg-neutral-950/60 border border-white/5 p-2 rounded-xs text-amber-200/90 flex items-center justify-between">
                      <span><strong>Nota de seguimiento:</strong> {item.notes}</span>
                      <button
                        onClick={() => {
                          setEditingNotesId(item.id);
                          setNotesDraft(item.notes || '');
                        }}
                        className="text-[10px] text-neutral-500 hover:text-white underline ml-2"
                      >
                        Editar
                      </button>
                    </div>
                  ) : null}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
