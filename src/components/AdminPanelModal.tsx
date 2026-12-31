import React, { useState, useEffect } from 'react';
import { 
  Trophy, DollarSign, Image as ImageIcon, MapPin, Check, 
  Trash2, Plus, Edit2, Save, X, RefreshCw, Database, 
  AlertCircle, CheckCircle, ExternalLink, Shield, Layers, 
  Eye, Users, MessageSquare, Download, Filter, Search, Tag
} from 'lucide-react';
import { 
  SponsorshipTier, KartSpaceSpot, GalleryItem, SPONSORSHIP_TIERS, KART_SPACES, GALLERY_ITEMS 
} from '../data/pilotData';
import { 
  fetchSponsorshipTiers, saveSponsorshipTier, 
  fetchKartSpaces, saveKartSpace, 
  fetchGalleryPhotos, saveGalleryPhoto, updateGalleryPhoto, deleteGalleryPhoto, syncOfficialGalleryToSupabase,
  fetchSponsorshipProposals, updateSponsorshipProposal, deleteSponsorshipProposal, 
  DbSponsorshipProposal, getStoredSupabaseConfig, testSupabaseConnection, saveCustomSupabaseConfig, clearCustomSupabaseConfig 
} from '../lib/supabase';

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDataUpdated?: () => void;
}

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({
  isOpen,
  onClose,
  onDataUpdated,
}) => {
  const [activeTab, setActiveTab] = useState<'cotizaciones' | 'disponibilidad' | 'galeria' | 'solicitudes' | 'supabase'>('cotizaciones');
  const [loading, setLoading] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // 1. Sponsorship Tiers State
  const [tiers, setTiers] = useState<SponsorshipTier[]>([]);
  const [editingTierId, setEditingTierId] = useState<string | null>(null);
  const [tierDraft, setTierDraft] = useState<SponsorshipTier | null>(null);

  // 2. Kart Spaces & Availability State
  const [spaces, setSpaces] = useState<KartSpaceSpot[]>([]);
  const [editingSpaceId, setEditingSpaceId] = useState<string | null>(null);
  const [spaceDraft, setSpaceDraft] = useState<KartSpaceSpot | null>(null);

  // 3. Gallery Photos State
  const [photos, setPhotos] = useState<GalleryItem[]>([]);
  const [editingPhotoId, setEditingPhotoId] = useState<string | null>(null);
  const [photoDraft, setPhotoDraft] = useState<GalleryItem | null>(null);
  const [newPhotoOpen, setNewPhotoOpen] = useState(false);
  const [newPhoto, setNewPhoto] = useState({
    title: '',
    category: 'competencia' as const,
    categoryLabel: 'En competencia',
    image: '',
    circuit: '',
    dateOrYear: 'Temporada Actual',
    description: '',
  });

  // 4. Proposals (Leads) State
  const [proposals, setProposals] = useState<DbSponsorshipProposal[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [proposalFilter, setProposalFilter] = useState('todos');

  // 5. Supabase Config State
  const [dbUrl, setDbUrl] = useState('');
  const [dbKey, setDbKey] = useState('');
  const [dbTestResult, setDbTestResult] = useState<{ success: boolean; message: string } | null>(null);

  const supabaseConfig = getStoredSupabaseConfig();

  // Load all data on open
  const loadAllData = async () => {
    setLoading(true);
    try {
      const [tiersRes, spacesRes, photosRes, proposalsRes] = await Promise.all([
        fetchSponsorshipTiers(),
        fetchKartSpaces(),
        fetchGalleryPhotos(),
        fetchSponsorshipProposals(),
      ]);

      setTiers(tiersRes.data);
      setSpaces(spacesRes.data);
      setPhotos(photosRes.data);
      setProposals(proposalsRes.data);

      setDbUrl(supabaseConfig.url);
      setDbKey(supabaseConfig.anonKey);
    } catch (err) {
      console.warn('Error loading admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadAllData();
      setFeedbackMsg(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const showNotification = (type: 'success' | 'error', text: string) => {
    setFeedbackMsg({ type, text });
    setTimeout(() => setFeedbackMsg(null), 4000);
  };

  /* -------------------------------------------------------------
   * 1. TIERS HANDLERS
   * ------------------------------------------------------------- */
  const handleEditTier = (tier: SponsorshipTier) => {
    setEditingTierId(tier.id);
    setTierDraft({ ...tier, commercialBenefits: [...tier.commercialBenefits] });
  };

  const handleSaveTier = async () => {
    if (!tierDraft) return;
    setLoading(true);
    const success = await saveSponsorshipTier(tierDraft);
    setLoading(false);
    if (success) {
      setTiers(prev => prev.map(t => t.id === tierDraft.id ? tierDraft : t));
      setEditingTierId(null);
      setTierDraft(null);
      showNotification('success', `Cotización y detalles de ${tierDraft.name} actualizados exitosamente.`);
      if (onDataUpdated) onDataUpdated();
    } else {
      showNotification('error', 'Error al guardar la cotización.');
    }
  };

  /* -------------------------------------------------------------
   * 2. KART SPACES & AVAILABILITY HANDLERS
   * ------------------------------------------------------------- */
  const handleEditSpace = (space: KartSpaceSpot) => {
    setEditingSpaceId(space.id);
    setSpaceDraft({ ...space });
  };

  const handleSaveSpace = async () => {
    if (!spaceDraft) return;
    setLoading(true);
    const success = await saveKartSpace(spaceDraft);
    setLoading(false);
    if (success) {
      setSpaces(prev => prev.map(s => s.id === spaceDraft.id ? spaceDraft : s));
      setEditingSpaceId(null);
      setSpaceDraft(null);
      showNotification('success', `Disponibilidad de "${spaceDraft.name}" actualizada a: ${spaceDraft.availability.toUpperCase()}.`);
      if (onDataUpdated) onDataUpdated();
    } else {
      showNotification('error', 'Error al actualizar el espacio en el kart.');
    }
  };

  /* -------------------------------------------------------------
   * 3. GALLERY HANDLERS
   * ------------------------------------------------------------- */
  const handleSaveNewPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPhoto.title.trim() || !newPhoto.image.trim()) return;

    const categoryLabels: Record<string, string> = {
      competencia: 'En competencia',
      kart: 'En el kart',
      podios: 'Podios y victorias',
      momentos: 'Momentos especiales',
      equipo: 'Equipo y preparación',
    };

    const item: GalleryItem = {
      id: `photo-${Date.now()}`,
      title: newPhoto.title.trim(),
      category: newPhoto.category,
      categoryLabel: categoryLabels[newPhoto.category] || 'En competencia',
      image: newPhoto.image.trim(),
      circuit: newPhoto.circuit.trim() || 'Circuito Provincial',
      dateOrYear: newPhoto.dateOrYear.trim() || 'Temporada Actual',
      description: newPhoto.description.trim() || 'Fotografía oficial de Ciro Mizawak #38.',
    };

    setLoading(true);
    const success = await saveGalleryPhoto(item);
    setLoading(false);

    if (success) {
      setPhotos(prev => [item, ...prev]);
      setNewPhotoOpen(false);
      setNewPhoto({
        title: '',
        category: 'competencia',
        categoryLabel: 'En competencia',
        image: '',
        circuit: '',
        dateOrYear: 'Temporada Actual',
        description: '',
      });
      showNotification('success', 'Nueva fotografía incorporada a la galería oficial.');
      if (onDataUpdated) onDataUpdated();
    } else {
      showNotification('error', 'Error al guardar la foto.');
    }
  };

  const handleDeletePhoto = async (id: string, title: string) => {
    if (window.confirm(`¿Confirmás eliminar la fotografía "${title}" de la galería?`)) {
      setLoading(true);
      const success = await deleteGalleryPhoto(id);
      setLoading(false);
      if (success) {
        setPhotos(prev => prev.filter(p => p.id !== id));
        showNotification('success', 'Fotografía eliminada con éxito.');
        if (onDataUpdated) onDataUpdated();
      }
    }
  };

  const handleUpdateExistingPhoto = async () => {
    if (!photoDraft) return;
    setLoading(true);
    const success = await updateGalleryPhoto(photoDraft);
    setLoading(false);
    if (success) {
      setPhotos(prev => prev.map(p => p.id === photoDraft.id ? photoDraft : p));
      setEditingPhotoId(null);
      setPhotoDraft(null);
      showNotification('success', 'Fotografía actualizada.');
      if (onDataUpdated) onDataUpdated();
    }
  };

  const handleSyncOfficialGallery = async () => {
    setLoading(true);
    const result = await syncOfficialGalleryToSupabase();
    const refreshed = await fetchGalleryPhotos();
    setPhotos(refreshed.data);
    setLoading(false);
    if (result.isLive) {
      showNotification(
        'success',
        result.inserted > 0
          ? `Se cargaron ${result.inserted} fotos nuevas en la nube (total oficial: ${result.total}).`
          : `Todas las ${result.total} fotos oficiales ya están sincronizadas en la nube.`
      );
    } else {
      showNotification(
        'success',
        `Galería oficial actualizada localmente (${result.total} fotos). Configurá Sincronización Cloud para guardarlas en la nube.`
      );
    }
    if (onDataUpdated) onDataUpdated();
  };

  /* -------------------------------------------------------------
   * 4. SUPABASE CONFIG HANDLERS
   * ------------------------------------------------------------- */
  const handleTestAndSaveDb = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const result = await testSupabaseConnection(dbUrl, dbKey);
    setLoading(false);
    setDbTestResult(result);

    if (result.success || dbUrl.trim()) {
      saveCustomSupabaseConfig(dbUrl, dbKey);
      showNotification('success', 'Credenciales actualizadas exitosamente.');
      if (onDataUpdated) onDataUpdated();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-md">
      <div className="bg-[#090B11] border border-white/20 rounded-sm max-w-6xl w-full max-h-[96vh] flex flex-col shadow-2xl text-white overflow-hidden">
        {/* Top Branding Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-red-950/70 via-neutral-900 to-[#0e111a] border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-600 rounded-xs flex items-center justify-center font-racing font-black text-2xl italic text-white shadow-md">
              #38
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-racing font-black text-xl sm:text-2xl uppercase italic tracking-wide text-white">
                  PANEL DE ADMINISTRACIÓN GENERAL
                </h2>
                <span className="text-[10px] font-mono uppercase bg-red-900/40 text-red-300 border border-red-700/60 px-2 py-0.5 rounded-xs">
                  CIRO MIZAWAK · JUNIOR A
                </span>
              </div>
              <p className="text-xs font-mono text-neutral-400">
                Gestión de cotizaciones de sponsors, disponibilidad del karting y galería oficial
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={loadAllData}
              disabled={loading}
              className="p-2 text-neutral-400 hover:text-white rounded-xs hover:bg-white/10 cursor-pointer"
              title="Recargar datos"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-neutral-400 hover:text-white rounded-xs hover:bg-white/10"
              aria-label="Cerrar panel de administración"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Global Feedback Alert */}
        {feedbackMsg && (
          <div className={`px-6 py-2.5 text-xs font-mono flex items-center gap-2 border-b ${
            feedbackMsg.type === 'success' 
              ? 'bg-emerald-950/90 border-emerald-700 text-emerald-200' 
              : 'bg-red-950/90 border-red-700 text-red-200'
          }`}>
            {feedbackMsg.type === 'success' ? <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" /> : <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />}
            <span>{feedbackMsg.text}</span>
          </div>
        )}

        {/* Navigation Tabs Bar */}
        <div className="flex items-center gap-1 px-6 pt-3 border-b border-white/10 bg-black/40 overflow-x-auto">
          <button
            onClick={() => setActiveTab('cotizaciones')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-racing uppercase tracking-wider transition-colors flex items-center gap-2 border-b-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'cotizaciones'
                ? 'border-red-600 text-white font-bold bg-white/5'
                : 'border-transparent text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <DollarSign className="w-4 h-4 text-amber-500" />
            Cotizaciones & Niveles
          </button>

          <button
            onClick={() => setActiveTab('disponibilidad')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-racing uppercase tracking-wider transition-colors flex items-center gap-2 border-b-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'disponibilidad'
                ? 'border-red-600 text-white font-bold bg-white/5'
                : 'border-transparent text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Layers className="w-4 h-4 text-red-500" />
            Disponibilidad en el Karting
          </button>

          <button
            onClick={() => setActiveTab('galeria')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-racing uppercase tracking-wider transition-colors flex items-center gap-2 border-b-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'galeria'
                ? 'border-red-600 text-white font-bold bg-white/5'
                : 'border-transparent text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <ImageIcon className="w-4 h-4 text-blue-500" />
            Galería de Fotos
          </button>

          <button
            onClick={() => setActiveTab('solicitudes')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-racing uppercase tracking-wider transition-colors flex items-center gap-2 border-b-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'solicitudes'
                ? 'border-red-600 text-white font-bold bg-white/5'
                : 'border-transparent text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Users className="w-4 h-4 text-emerald-500" />
            Solicitudes de Sponsors ({proposals.length})
          </button>

          <button
            onClick={() => setActiveTab('supabase')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-racing uppercase tracking-wider transition-colors flex items-center gap-2 border-b-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'supabase'
                ? 'border-red-600 text-white font-bold bg-white/5'
                : 'border-transparent text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Database className="w-4 h-4 text-neutral-400" />
            Sincronización Cloud
          </button>
        </div>

        {/* Tab 1: Cotizaciones para Sponsors */}
        {activeTab === 'cotizaciones' && (
          <div className="p-6 overflow-y-auto space-y-6 flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <h3 className="font-racing font-bold text-2xl uppercase text-white">
                  COTIZACIONES Y NIVELES DE PATROCINIO
                </h3>
                <p className="text-xs text-neutral-400 font-mono mt-0.5">
                  Modificá los importes sugeridos, espacios publicitarios incluidos y beneficios comerciales que ven los visitantes.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tiers.map((tier) => {
                const isEditing = editingTierId === tier.id;
                return (
                  <div
                    key={tier.id}
                    className="p-5 bg-gradient-to-br from-neutral-900 via-[#10131d] to-[#0a0c13] border border-white/10 rounded-sm relative flex flex-col justify-between"
                  >
                    {isEditing && tierDraft ? (
                      /* Editing Form for this Tier */
                      <div className="space-y-4 font-mono text-xs">
                        <div className="flex items-center justify-between border-b border-white/10 pb-2">
                          <span className="font-racing font-bold text-lg uppercase text-red-500">
                            EDITANDO {tier.name}
                          </span>
                          <label className="flex items-center gap-1.5 cursor-pointer text-amber-400">
                            <input
                              type="checkbox"
                              checked={tierDraft.popular || false}
                              onChange={(e) => setTierDraft({ ...tierDraft, popular: e.target.checked })}
                            />
                            <span>Destacado (Popular)</span>
                          </label>
                        </div>

                        <div>
                          <label className="text-neutral-400 block mb-1">Inversión Sugerida / Cotización:</label>
                          <input
                            type="text"
                            value={tierDraft.suggestedInvestment}
                            onChange={(e) => setTierDraft({ ...tierDraft, suggestedInvestment: e.target.value })}
                            placeholder="Ej: $180.000 / fecha o A convenir"
                            className="w-full bg-black/80 border border-white/20 p-2 text-white font-bold text-xs rounded-xs focus:border-red-500"
                          />
                        </div>

                        <div>
                          <label className="text-neutral-400 block mb-1">Subtítulo / Tagline:</label>
                          <input
                            type="text"
                            value={tierDraft.tagline}
                            onChange={(e) => setTierDraft({ ...tierDraft, tagline: e.target.value })}
                            className="w-full bg-black/80 border border-white/20 p-2 text-white text-xs rounded-xs focus:border-red-500"
                          />
                        </div>

                        <div>
                          <label className="text-neutral-400 block mb-1">Ubicación en el Kart:</label>
                          <input
                            type="text"
                            value={tierDraft.kartLocation}
                            onChange={(e) => setTierDraft({ ...tierDraft, kartLocation: e.target.value })}
                            className="w-full bg-black/80 border border-white/20 p-2 text-white text-xs rounded-xs focus:border-red-500"
                          />
                        </div>

                        <div>
                          <label className="text-neutral-400 block mb-1">Indumentaria & Buzo:</label>
                          <input
                            type="text"
                            value={tierDraft.suitLocation}
                            onChange={(e) => setTierDraft({ ...tierDraft, suitLocation: e.target.value })}
                            className="w-full bg-black/80 border border-white/20 p-2 text-white text-xs rounded-xs focus:border-red-500"
                          />
                        </div>

                        <div>
                          <label className="text-neutral-400 block mb-1">Beneficios Comerciales (uno por línea):</label>
                          <textarea
                            rows={3}
                            value={tierDraft.commercialBenefits.join('\n')}
                            onChange={(e) => setTierDraft({ ...tierDraft, commercialBenefits: e.target.value.split('\n').filter(Boolean) })}
                            className="w-full bg-black/80 border border-white/20 p-2 text-white text-xs rounded-xs focus:border-red-500 resize-none"
                          />
                        </div>

                        <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
                          <button
                            onClick={() => {
                              setEditingTierId(null);
                              setTierDraft(null);
                            }}
                            className="px-3 py-1.5 text-neutral-400 hover:text-white"
                          >
                            Cancelar
                          </button>
                          <button
                            onClick={handleSaveTier}
                            className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-red-600 hover:bg-red-500 text-white font-racing uppercase italic font-bold rounded-xs cursor-pointer"
                          >
                            <Save className="w-3.5 h-3.5" /> Guardar Cambios
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* Display View */
                      <>
                        <div>
                          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
                            <h4 className="font-racing font-bold text-xl uppercase text-white">
                              {tier.name}
                            </h4>
                            {tier.popular && (
                              <span className="text-[10px] font-racing uppercase bg-red-600 text-white px-2 py-0.5 rounded-xs">
                                DESTACADO
                              </span>
                            )}
                          </div>

                          <div className="mb-4">
                            <span className="text-[10px] font-mono uppercase text-neutral-500 block">Cotización en el sitio:</span>
                            <span className="text-lg font-bold font-mono text-amber-400">
                              {tier.suggestedInvestment}
                            </span>
                            <p className="text-xs text-neutral-400 mt-1">{tier.tagline}</p>
                          </div>

                          <div className="space-y-2 text-xs font-mono text-neutral-300 mb-4 bg-black/40 p-3 rounded-xs border border-white/5">
                            <div>
                              <span className="text-neutral-500 block text-[10px]">KART:</span>
                              <span>{tier.kartLocation}</span>
                            </div>
                            <div>
                              <span className="text-neutral-500 block text-[10px]">INDUMENTARIA:</span>
                              <span>{tier.suitLocation}</span>
                            </div>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-white/10 flex justify-end">
                          <button
                            onClick={() => handleEditTier(tier)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-racing uppercase italic font-bold rounded-xs cursor-pointer"
                          >
                            <Edit2 className="w-3 h-3 text-red-500" /> Modificar Cotización
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 2: Disponibilidad de Lugares en el Karting */}
        {activeTab === 'disponibilidad' && (
          <div className="p-6 overflow-y-auto space-y-6 flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <h3 className="font-racing font-bold text-2xl uppercase text-white">
                  DISPONIBILIDAD DE LUGARES EN EL KARTING & INDUMENTARIA
                </h3>
                <p className="text-xs text-neutral-400 font-mono mt-0.5">
                  Marcá los espacios como Disponibles, Reservados (en negociación) u Ocupados (con nombre de marca y empresa asignada).
                </p>
              </div>

              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Disponible
                </span>
                <span className="flex items-center gap-1.5 text-amber-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Reservado
                </span>
                <span className="flex items-center gap-1.5 text-red-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600" /> Ocupado
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {spaces.map((space) => {
                const isEditing = editingSpaceId === space.id;
                return (
                  <div
                    key={space.id}
                    className={`p-5 rounded-xs border transition-all ${
                      space.availability === 'disponible'
                        ? 'bg-neutral-900/90 border-emerald-500/40'
                        : space.availability === 'reservado'
                        ? 'bg-neutral-900/90 border-amber-500/40'
                        : 'bg-neutral-900/90 border-red-600/50'
                    }`}
                  >
                    {isEditing && spaceDraft ? (
                      /* Editing Form for this Kart Space */
                      <div className="space-y-3 font-mono text-xs">
                        <div className="border-b border-white/10 pb-2">
                          <span className="font-racing font-bold text-base uppercase text-white">
                            EDITAR {space.name}
                          </span>
                        </div>

                        <div>
                          <label className="text-neutral-400 block mb-1">Estado de Disponibilidad:</label>
                          <select
                            value={spaceDraft.availability}
                            onChange={(e) => setSpaceDraft({ ...spaceDraft, availability: e.target.value as any })}
                            className="w-full bg-black border border-white/20 p-2 text-xs text-white rounded-xs focus:border-red-500 font-bold"
                          >
                            <option value="disponible">🟢 DISPONIBLE (Abierto a sponsors)</option>
                            <option value="reservado">🟡 RESERVADO (En negociación)</option>
                            <option value="ocupado">🔴 OCUPADO (Vendido / Empresa asignada)</option>
                          </select>
                        </div>

                        <div>
                          <label className="text-neutral-400 block mb-1">Empresa / Sponsor Asignado:</label>
                          <input
                            type="text"
                            value={spaceDraft.sponsorAssigned || ''}
                            onChange={(e) => setSpaceDraft({ ...spaceDraft, sponsorAssigned: e.target.value })}
                            placeholder="Ej: YPF / Transporte del Litoral"
                            className="w-full bg-black border border-white/20 p-2 text-xs text-white rounded-xs focus:border-red-500"
                          />
                        </div>

                        <div>
                          <label className="text-neutral-400 block mb-1">Nivel Correspondiente:</label>
                          <input
                            type="text"
                            value={spaceDraft.tier}
                            onChange={(e) => setSpaceDraft({ ...spaceDraft, tier: e.target.value })}
                            className="w-full bg-black border border-white/20 p-2 text-xs text-white rounded-xs focus:border-red-500"
                          />
                        </div>

                        <div>
                          <label className="text-neutral-400 block mb-1">Dimensiones:</label>
                          <input
                            type="text"
                            value={spaceDraft.dimensions}
                            onChange={(e) => setSpaceDraft({ ...spaceDraft, dimensions: e.target.value })}
                            className="w-full bg-black border border-white/20 p-2 text-xs text-white rounded-xs focus:border-red-500"
                          />
                        </div>

                        <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
                          <button
                            onClick={() => {
                              setEditingSpaceId(null);
                              setSpaceDraft(null);
                            }}
                            className="px-3 py-1.5 text-neutral-400 hover:text-white"
                          >
                            Cancelar
                          </button>
                          <button
                            onClick={handleSaveSpace}
                            className="px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white font-racing uppercase italic font-bold rounded-xs cursor-pointer"
                          >
                            Guardar
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* Display View */
                      <div className="flex flex-col justify-between h-full space-y-4">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className={`text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded-xs border ${
                              space.availability === 'disponible'
                                ? 'bg-emerald-950 text-emerald-300 border-emerald-600'
                                : space.availability === 'reservado'
                                ? 'bg-amber-950 text-amber-300 border-amber-600'
                                : 'bg-red-950 text-red-300 border-red-600'
                            }`}>
                              {space.availability.toUpperCase()}
                            </span>
                            <span className="text-[10px] font-mono text-neutral-500">
                              Vista: {space.view.toUpperCase()}
                            </span>
                          </div>

                          <h4 className="font-racing font-bold text-lg uppercase text-white">
                            {space.name}
                          </h4>

                          {space.sponsorAssigned && (
                            <div className="mt-2 p-2 bg-black/60 rounded-xs border border-white/10 text-xs font-mono">
                              <span className="text-neutral-500 block text-[10px]">PATROCINADOR ASIGNADO:</span>
                              <span className="text-white font-bold text-sm text-red-400">
                                {space.sponsorAssigned}
                              </span>
                            </div>
                          )}

                          <div className="mt-3 space-y-1 text-xs font-mono text-neutral-400">
                            <div>Nivel: <strong className="text-neutral-200">{space.tier}</strong></div>
                            <div>Dimensiones: <strong className="text-neutral-200">{space.dimensions}</strong></div>
                            <div>Impacto: <strong className="text-neutral-200">{space.visibilityScore}</strong></div>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-white/10 flex justify-end">
                          <button
                            onClick={() => handleEditSpace(space)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-racing uppercase italic font-bold rounded-xs cursor-pointer"
                          >
                            <Edit2 className="w-3 h-3 text-amber-400" /> Cambiar Estado
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 3: Galería de Fotos */}
        {activeTab === 'galeria' && (
          <div className="p-6 overflow-y-auto space-y-6 flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <h3 className="font-racing font-bold text-2xl uppercase text-white">
                  ADMINISTRACIÓN DE LA GALERÍA DE FOTOS
                </h3>
                <p className="text-xs text-neutral-400 font-mono mt-0.5">
                  Subí nuevas fotografías con URL directa, editá títulos y eliminá tomas antiguas.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                <button
                  onClick={handleSyncOfficialGallery}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-neutral-800 hover:bg-neutral-700 disabled:opacity-60 text-neutral-100 border border-white/15 font-racing uppercase italic font-bold text-xs rounded-xs cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${loading ? 'animate-spin' : ''}`} />
                  Sincronizar Oficiales ({GALLERY_ITEMS.length})
                </button>
                <button
                  onClick={() => setNewPhotoOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-racing uppercase italic font-bold text-xs rounded-xs cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Agregar Nueva Foto
                </button>
              </div>
            </div>

            {/* Modal / Form to add photo */}
            {newPhotoOpen && (
              <form onSubmit={handleSaveNewPhoto} className="p-5 bg-black/80 border border-red-600/60 rounded-xs space-y-4 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="font-racing font-bold text-lg uppercase text-white">
                    INCORPORAR FOTO A LA GALERÍA
                  </span>
                  <button onClick={() => setNewPhotoOpen(false)} className="text-neutral-400 hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-neutral-400 block mb-1">Título de la fotografía *</label>
                    <input
                      type="text"
                      required
                      value={newPhoto.title}
                      onChange={(e) => setNewPhoto({ ...newPhoto, title: e.target.value })}
                      placeholder="Ej: Festejo en el podio de Concordia"
                      className="w-full bg-neutral-900 border border-white/15 p-2 text-white text-xs rounded-xs focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="text-neutral-400 block mb-1">Categoría *</label>
                    <select
                      value={newPhoto.category}
                      onChange={(e) => setNewPhoto({ ...newPhoto, category: e.target.value as any })}
                      className="w-full bg-neutral-900 border border-white/15 p-2 text-white text-xs rounded-xs focus:border-red-500"
                    >
                      <option value="competencia">En competencia</option>
                      <option value="kart">En el kart</option>
                      <option value="podios">Podios y victorias</option>
                      <option value="momentos">Momentos especiales</option>
                      <option value="equipo">Equipo y preparación</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-neutral-400 block mb-1">URL de la imagen *</label>
                    <input
                      type="url"
                      required
                      value={newPhoto.image}
                      onChange={(e) => setNewPhoto({ ...newPhoto, image: e.target.value })}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full bg-neutral-900 border border-white/15 p-2 text-white text-xs rounded-xs focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="text-neutral-400 block mb-1">Circuito / Escenario</label>
                    <input
                      type="text"
                      value={newPhoto.circuit}
                      onChange={(e) => setNewPhoto({ ...newPhoto, circuit: e.target.value })}
                      placeholder="Ej: Autódromo Ciudad de Paraná"
                      className="w-full bg-neutral-900 border border-white/15 p-2 text-white text-xs rounded-xs focus:border-red-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-neutral-400 block mb-1">Descripción breve</label>
                  <input
                    type="text"
                    value={newPhoto.description}
                    onChange={(e) => setNewPhoto({ ...newPhoto, description: e.target.value })}
                    placeholder="Descripción o contexto de la carrera..."
                    className="w-full bg-neutral-900 border border-white/15 p-2 text-white text-xs rounded-xs focus:border-red-500"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setNewPhotoOpen(false)}
                    className="px-4 py-2 text-neutral-400 hover:text-white"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-red-600 hover:bg-red-500 text-white font-racing uppercase italic font-bold rounded-xs cursor-pointer"
                  >
                    Guardar en Galería
                  </button>
                </div>
              </form>
            )}

            {/* Photos List Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  className="bg-neutral-900 border border-white/10 rounded-xs overflow-hidden flex flex-col justify-between group"
                >
                  <div className="relative h-44 bg-black">
                    <img
                      src={photo.image}
                      alt={photo.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                    <span className="absolute top-2 left-2 bg-black/80 text-[10px] font-mono text-red-400 px-2 py-0.5 rounded-xs border border-white/10">
                      {photo.categoryLabel}
                    </span>
                  </div>

                  <div className="p-4 space-y-2">
                    <h4 className="font-racing font-bold text-base uppercase text-white line-clamp-1">
                      {photo.title}
                    </h4>
                    <p className="text-[11px] font-mono text-neutral-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-red-500" /> {photo.circuit}
                    </p>
                    <p className="text-xs text-neutral-300 line-clamp-2">
                      {photo.description}
                    </p>
                  </div>

                  <div className="p-3 bg-black/40 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-neutral-500">
                      {photo.dateOrYear}
                    </span>
                    <button
                      onClick={() => handleDeletePhoto(photo.id, photo.title)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs text-red-400 hover:text-red-300 bg-red-950/60 hover:bg-red-900/60 rounded-xs transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Solicitudes de Sponsors */}
        {activeTab === 'solicitudes' && (
          <div className="p-6 overflow-y-auto space-y-5 flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <h3 className="font-racing font-bold text-2xl uppercase text-white">
                  SOLICITUDES Y PROPUESTAS DE PATROCINIO
                </h3>
                <p className="text-xs text-neutral-400 font-mono mt-0.5">
                  Seguimiento de empresas interesadas, respuesta por WhatsApp y notas de negociación.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar empresa..."
                  className="bg-black/70 border border-white/15 px-3 py-1.5 text-xs text-white rounded-xs focus:outline-none w-48 sm:w-60"
                />
              </div>
            </div>

            <div className="space-y-3 font-mono text-xs">
              {proposals.filter(p => p.company.toLowerCase().includes(searchTerm.toLowerCase()) || p.full_name.toLowerCase().includes(searchTerm.toLowerCase())).map((p) => {
                const cleanPhone = p.phone.replace(/[^0-9]/g, '');
                const waUrl = `https://wa.me/${cleanPhone.startsWith('54') ? cleanPhone : '549' + cleanPhone}?text=Hola%20${encodeURIComponent(p.full_name)},%20te%20escribimos%20desde%20el%20equipo%20de%20Ciro%20Mizawak%20%2338%20respecto%20a%20tu%20propuesta%20de%20patrocinio%20para%20${encodeURIComponent(p.company)}.`;

                return (
                  <div key={p.id} className="p-4 bg-neutral-900/90 border border-white/10 rounded-xs space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
                      <div className="flex items-center gap-3">
                        <span className="font-racing font-bold text-lg uppercase text-white">
                          {p.company}
                        </span>
                        <span className="text-neutral-400">({p.full_name})</span>
                        <span className="bg-red-950 text-red-400 border border-red-800 px-2 py-0.5 rounded-xs text-[10px] font-bold">
                          {p.proposal_type}
                        </span>
                      </div>

                      <select
                        value={p.status}
                        onChange={async (e) => {
                          const newStatus = e.target.value as any;
                          await updateSponsorshipProposal(p.id, { status: newStatus });
                          setProposals(prev => prev.map(item => item.id === p.id ? { ...item, status: newStatus } : item));
                          showNotification('success', `Estado actualizado a ${newStatus}`);
                        }}
                        className="bg-black border border-white/20 p-1 text-xs text-white rounded-xs"
                      >
                        <option value="pendiente">Pendiente</option>
                        <option value="en_contacto">En Contacto</option>
                        <option value="aprobado">Aprobado / Cerrado</option>
                        <option value="archivado">Archivado</option>
                      </select>
                    </div>

                    <div className="p-2.5 bg-black/40 rounded-xs text-neutral-300">
                      {p.message}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex items-center gap-4 text-neutral-400">
                        <span>Tel: {p.phone}</span>
                        <span>Email: {p.email}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xs font-racing uppercase italic font-bold text-xs"
                        >
                          <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
                        </a>
                        <button
                          onClick={async () => {
                            if (window.confirm('¿Confirmás eliminar esta solicitud?')) {
                              await deleteSponsorshipProposal(p.id);
                              setProposals(prev => prev.filter(item => item.id !== p.id));
                              showNotification('success', 'Solicitud eliminada');
                            }
                          }}
                          className="p-1 text-red-400 hover:text-red-300 bg-red-950/60 rounded-xs"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 5: Supabase Config */}
        {activeTab === 'supabase' && (
          <div className="p-6 overflow-y-auto space-y-6 flex-1">
            <div className="border-b border-white/10 pb-4">
              <h3 className="font-racing font-bold text-2xl uppercase text-white">
                CONFIGURACIÓN DE ALMACENAMIENTO CLOUD
              </h3>
              <p className="text-xs text-neutral-400 font-mono mt-0.5">
                Ingresá las credenciales de tu proyecto para sincronizar cotizaciones, lugares del karting y fotos en tiempo real.
              </p>
            </div>

            <form onSubmit={handleTestAndSaveDb} className="space-y-4 font-mono text-xs max-w-2xl">
              <div>
                <label className="text-neutral-400 block mb-1">Project URL (VITE_SUPABASE_URL):</label>
                <input
                  type="url"
                  value={dbUrl}
                  onChange={(e) => setDbUrl(e.target.value)}
                  placeholder="https://xyzproject.supabase.co"
                  className="w-full bg-black border border-white/20 p-2.5 text-white rounded-xs focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Anon / Public API Key (VITE_SUPABASE_ANON_KEY):</label>
                <input
                  type="password"
                  value={dbKey}
                  onChange={(e) => setDbKey(e.target.value)}
                  placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                  className="w-full bg-black border border-white/20 p-2.5 text-white rounded-xs focus:border-emerald-500 focus:outline-none"
                />
              </div>

              {dbTestResult && (
                <div className={`p-3 rounded-xs border text-xs ${
                  dbTestResult.success ? 'bg-emerald-950/80 border-emerald-600 text-emerald-200' : 'bg-amber-950/80 border-amber-600 text-amber-200'
                }`}>
                  {dbTestResult.message}
                </div>
              )}

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-racing uppercase italic font-bold text-xs rounded-xs cursor-pointer shadow-lg"
                >
                  Probar y Guardar Conexión
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearCustomSupabaseConfig();
                    setDbUrl('');
                    setDbKey('');
                    showNotification('success', 'Modo Almacenamiento Local activado.');
                  }}
                  className="px-4 py-2 text-neutral-400 hover:text-white underline cursor-pointer"
                >
                  Restablecer a Local Storage
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
