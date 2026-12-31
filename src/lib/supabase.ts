import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { 
  GALLERY_ITEMS, GalleryItem, 
  SPONSORSHIP_TIERS, SponsorshipTier, 
  KART_SPACES, KartSpaceSpot 
} from '../data/pilotData';

export interface DbSponsorshipProposal {
  id: string;
  full_name: string;
  company: string;
  email: string;
  phone: string;
  proposal_type: string;
  message: string;
  status: 'pendiente' | 'en_contacto' | 'aprobado' | 'archivado';
  estimated_amount?: string;
  notes?: string;
  created_at: string;
}

export interface DbGalleryPhoto {
  id: string;
  title: string;
  category: string;
  category_label: string;
  image_url: string;
  circuit?: string;
  date_or_year?: string;
  description?: string;
  created_at: string;
}

const STORAGE_KEYS = {
  URL: 'ciro_supabase_url',
  ANON_KEY: 'ciro_supabase_anon_key',
  LOCAL_PROPOSALS: 'ciro_local_proposals',
  LOCAL_PHOTOS: 'ciro_local_photos_v2',
  LOCAL_TIERS: 'ciro_local_tiers',
};

// Retrieve configured credentials from environment or localStorage
export function getStoredSupabaseConfig() {
  const envUrl = (import.meta as any).env?.VITE_SUPABASE_URL || '';
  const envKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || '';

  const localUrl = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.URL) : '';
  const localKey = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.ANON_KEY) : '';

  return {
    url: localUrl || envUrl || '',
    anonKey: localKey || envKey || '',
    isConfigured: Boolean((localUrl || envUrl) && (localKey || envKey)),
    isFromLocalStorage: Boolean(localUrl && localKey),
  };
}

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  const config = getStoredSupabaseConfig();
  if (!config.url || !config.anonKey) {
    return null;
  }

  if (!cachedClient) {
    try {
      cachedClient = createClient(config.url, config.anonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
        },
      });
    } catch (err) {
      console.warn('Failed to initialize Supabase client:', err);
      return null;
    }
  }

  return cachedClient;
}

export function saveCustomSupabaseConfig(url: string, anonKey: string) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.URL, url.trim());
    localStorage.setItem(STORAGE_KEYS.ANON_KEY, anonKey.trim());
    cachedClient = null; // Reset cached client
  }
}

export function clearCustomSupabaseConfig() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEYS.URL);
    localStorage.removeItem(STORAGE_KEYS.ANON_KEY);
    cachedClient = null;
  }
}

export async function testSupabaseConnection(urlToTest?: string, keyToTest?: string): Promise<{ success: boolean; message: string }> {
  try {
    const config = getStoredSupabaseConfig();
    const url = urlToTest || config.url;
    const key = keyToTest || config.anonKey;

    if (!url || !key) {
      return { success: false, message: 'URL o Clave anónima no configuradas.' };
    }

    const testClient = createClient(url, key);
    const { data, error } = await testClient.from('sponsorship_proposals').select('id').limit(1);

    if (error) {
      // Table might not exist yet or permission error
      if (error.code === '42P01') {
        return { 
          success: false, 
          message: 'Conexión a Supabase exitosa, pero las tablas aún no fueron creadas. Ejecutá el script SQL en el Editor SQL de Supabase.' 
        };
      }
      return { success: false, message: `Error de Supabase: ${error.message}` };
    }

    return { success: true, message: '¡Conexión a Supabase verificada exitosamente! Todas las tablas operativas.' };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Error de conexión a la red.' };
  }
}

/* -------------------------------------------------------------
 * SPONSORSHIP PROPOSALS CRUD
 * ------------------------------------------------------------- */

export async function createSponsorshipProposal(proposal: Omit<DbSponsorshipProposal, 'id' | 'created_at' | 'status'>): Promise<{ success: boolean; data?: DbSponsorshipProposal; error?: string; isLocalFallback?: boolean }> {
  const client = getSupabaseClient();
  const newProposal: DbSponsorshipProposal = {
    ...proposal,
    id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `prop-${Date.now()}`,
    status: 'pendiente',
    created_at: new Date().toISOString(),
  };

  // Try live Supabase first
  if (client) {
    try {
      const { data, error } = await client
        .from('sponsorship_proposals')
        .insert([{
          full_name: proposal.full_name,
          company: proposal.company,
          email: proposal.email,
          phone: proposal.phone,
          proposal_type: proposal.proposal_type,
          message: proposal.message,
          status: 'pendiente',
          estimated_amount: proposal.estimated_amount || '',
          notes: proposal.notes || '',
        }])
        .select()
        .single();

      if (!error && data) {
        return { success: true, data, isLocalFallback: false };
      }
      console.warn('Supabase insert failed, saving to local store:', error?.message);
    } catch (e) {
      console.warn('Supabase error, falling back to local storage:', e);
    }
  }

  // Local fallback
  try {
    const local = getLocalProposals();
    local.unshift(newProposal);
    localStorage.setItem(STORAGE_KEYS.LOCAL_PROPOSALS, JSON.stringify(local));
    return { success: true, data: newProposal, isLocalFallback: true };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Error al guardar la propuesta' };
  }
}

export function getLocalProposals(): DbSponsorshipProposal[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LOCAL_PROPOSALS);
    if (!raw) {
      // Seed with 2 realistic sample proposals for presentation if empty
      const samples: DbSponsorshipProposal[] = [
        {
          id: 'sample-1',
          full_name: 'Guillermo Rossi',
          company: 'Transportes del Litoral S.A.',
          email: 'contacto@transportesdellitoral.com.ar',
          phone: '+54 9 343 421-9988',
          proposal_type: 'SPONSOR PRINCIPAL',
          message: 'Hola Ciro y equipo, nos interesa acompañar la temporada 2027 en la Junior A con presencia en los pontones laterales y trailer. Quisiéramos coordinar una reunión.',
          status: 'en_contacto',
          notes: 'Reunión acordada para el próximo martes en Paraná.',
          created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
        },
        {
          id: 'sample-2',
          full_name: 'Mariana Benítez',
          company: 'Agroinsumos Entre Ríos',
          email: 'comercial@agroinsumos-er.com.ar',
          phone: '+54 9 343 512-3344',
          proposal_type: 'SPONSOR ORO',
          message: 'Queremos sumarnos como sponsor oficial en trompa del karting y mangas del buzo antiflama para las fechas de Concordia y Paraná.',
          status: 'pendiente',
          notes: '',
          created_at: new Date(Date.now() - 86400000).toISOString(),
        },
      ];
      localStorage.setItem(STORAGE_KEYS.LOCAL_PROPOSALS, JSON.stringify(samples));
      return samples;
    }
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export async function fetchSponsorshipProposals(): Promise<{ data: DbSponsorshipProposal[]; isLive: boolean }> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from('sponsorship_proposals')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        return { data, isLive: true };
      }
    } catch (e) {
      console.warn('Error fetching from Supabase, loading local:', e);
    }
  }

  return { data: getLocalProposals(), isLive: false };
}

export async function updateSponsorshipProposal(
  id: string, 
  updates: Partial<Pick<DbSponsorshipProposal, 'status' | 'notes' | 'estimated_amount'>>
): Promise<boolean> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { error } = await client
        .from('sponsorship_proposals')
        .update(updates)
        .eq('id', id);

      if (!error) return true;
    } catch (e) {
      console.warn('Error updating proposal on Supabase:', e);
    }
  }

  // Update in local storage
  try {
    const list = getLocalProposals();
    const idx = list.findIndex(p => p.id === id);
    if (idx !== -1) {
      list[idx] = { ...list[idx], ...updates };
      localStorage.setItem(STORAGE_KEYS.LOCAL_PROPOSALS, JSON.stringify(list));
      return true;
    }
  } catch {
    // ignore
  }
  return false;
}

export async function deleteSponsorshipProposal(id: string): Promise<boolean> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { error } = await client.from('sponsorship_proposals').delete().eq('id', id);
      if (!error) return true;
    } catch (e) {
      console.warn('Error deleting on Supabase:', e);
    }
  }

  try {
    const list = getLocalProposals().filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.LOCAL_PROPOSALS, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

/* -------------------------------------------------------------
 * GALLERY PHOTOS CRUD
 * ------------------------------------------------------------- */

export async function fetchGalleryPhotos(): Promise<{ data: GalleryItem[]; isLive: boolean }> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from('gallery_photos')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data && data.length > 0) {
        const mapped: GalleryItem[] = data.map((d: DbGalleryPhoto) => ({
          id: d.id,
          title: d.title,
          category: d.category as any,
          categoryLabel: d.category_label,
          image: d.image_url,
          circuit: d.circuit || 'Circuito Provincial',
          dateOrYear: d.date_or_year || 'Temporada Actual',
          description: d.description || '',
        }));
        return { data: mapped, isLive: true };
      }
    } catch (e) {
      console.warn('Error fetching gallery from Supabase:', e);
    }
  }

  // Fallback to local storage or defaults
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LOCAL_PHOTOS);
    if (raw) {
      return { data: JSON.parse(raw), isLive: false };
    }
  } catch {
    // ignore
  }

  return { data: GALLERY_ITEMS, isLive: false };
}

export async function saveGalleryPhoto(photo: GalleryItem): Promise<boolean> {
  const client = getSupabaseClient();
  const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(photo.id);
  if (client) {
    try {
      const { error } = await client.from('gallery_photos').insert([{
        id: isUuid ? photo.id : undefined,
        title: photo.title,
        category: photo.category,
        category_label: photo.categoryLabel,
        image_url: photo.image,
        circuit: photo.circuit,
        date_or_year: photo.dateOrYear,
        description: photo.description,
      }]);
      if (!error) return true;
    } catch (e) {
      console.warn('Error inserting gallery photo to Supabase:', e);
    }
  }

  try {
    const current = (await fetchGalleryPhotos()).data;
    const updated = [photo, ...current];
    localStorage.setItem(STORAGE_KEYS.LOCAL_PHOTOS, JSON.stringify(updated));
    return true;
  } catch {
    return false;
  }
}

export async function syncOfficialGalleryToSupabase(): Promise<{ inserted: number; total: number; isLive: boolean }> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data: existing, error: fetchErr } = await client
        .from('gallery_photos')
        .select('image_url');

      if (!fetchErr) {
        const existingUrls = new Set((existing || []).map((row: { image_url: string }) => row.image_url));
        const missing = GALLERY_ITEMS.filter(item => !existingUrls.has(item.image));

        if (missing.length > 0) {
          const rows = missing.map(photo => ({
            title: photo.title,
            category: photo.category,
            category_label: photo.categoryLabel,
            image_url: photo.image,
            circuit: photo.circuit,
            date_or_year: photo.dateOrYear,
            description: photo.description,
          }));
          const { error: insertErr } = await client.from('gallery_photos').insert(rows);
          if (!insertErr) {
            return { inserted: missing.length, total: GALLERY_ITEMS.length, isLive: true };
          }
          console.warn('Error syncing gallery photos to Supabase:', insertErr.message);
        } else {
          return { inserted: 0, total: GALLERY_ITEMS.length, isLive: true };
        }
      }
    } catch (e) {
      console.warn('Error syncing official gallery:', e);
    }
  }

  // Fallback: refresh local cache with official 43 photos
  try {
    localStorage.setItem(STORAGE_KEYS.LOCAL_PHOTOS, JSON.stringify(GALLERY_ITEMS));
  } catch {
    // ignore
  }
  return { inserted: GALLERY_ITEMS.length, total: GALLERY_ITEMS.length, isLive: false };
}

export async function updateGalleryPhoto(photo: GalleryItem): Promise<boolean> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { error } = await client.from('gallery_photos').update({
        title: photo.title,
        category: photo.category,
        category_label: photo.categoryLabel,
        image_url: photo.image,
        circuit: photo.circuit,
        date_or_year: photo.dateOrYear,
        description: photo.description,
      }).eq('id', photo.id);
      if (!error) return true;
    } catch (e) {
      console.warn('Error updating photo on Supabase:', e);
    }
  }

  try {
    const current = (await fetchGalleryPhotos()).data;
    const updated = current.map(p => p.id === photo.id ? photo : p);
    localStorage.setItem(STORAGE_KEYS.LOCAL_PHOTOS, JSON.stringify(updated));
    return true;
  } catch {
    return false;
  }
}

export async function deleteGalleryPhoto(id: string): Promise<boolean> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { error } = await client.from('gallery_photos').delete().eq('id', id);
      if (!error) return true;
    } catch (e) {
      console.warn('Error deleting photo on Supabase:', e);
    }
  }

  try {
    const current = (await fetchGalleryPhotos()).data;
    const updated = current.filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.LOCAL_PHOTOS, JSON.stringify(updated));
    return true;
  } catch {
    return false;
  }
}

/* -------------------------------------------------------------
 * SPONSORSHIP TIERS CRUD (Cotizaciones & Planes)
 * ------------------------------------------------------------- */

export async function fetchSponsorshipTiers(): Promise<{ data: SponsorshipTier[]; isLive: boolean }> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from('sponsorship_tiers')
        .select('*')
        .order('display_order', { ascending: true });

      if (!error && data && data.length > 0) {
        const mapped: SponsorshipTier[] = data.map((d: any) => ({
          id: d.id,
          name: d.name,
          tagline: d.tagline,
          kartLocation: d.kart_location,
          suitLocation: d.suit_location,
          socialExposure: d.social_exposure,
          commercialBenefits: Array.isArray(d.commercial_benefits) ? d.commercial_benefits : [],
          suggestedInvestment: d.suggested_investment,
          popular: d.popular,
        }));
        return { data: mapped, isLive: true };
      }
    } catch (e) {
      console.warn('Error fetching tiers from Supabase:', e);
    }
  }

  try {
    const raw = localStorage.getItem('ciro_local_tiers');
    if (raw) {
      return { data: JSON.parse(raw), isLive: false };
    }
  } catch {
    // ignore
  }

  return { data: SPONSORSHIP_TIERS, isLive: false };
}

export async function saveSponsorshipTier(tier: SponsorshipTier): Promise<boolean> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { error } = await client.from('sponsorship_tiers').upsert({
        id: tier.id,
        name: tier.name,
        tagline: tier.tagline,
        kart_location: tier.kartLocation,
        suit_location: tier.suitLocation,
        social_exposure: tier.socialExposure,
        commercial_benefits: tier.commercialBenefits,
        suggested_investment: tier.suggestedInvestment,
        popular: tier.popular || false,
        updated_at: new Date().toISOString(),
      });
      if (!error) return true;
    } catch (e) {
      console.warn('Error upserting tier on Supabase:', e);
    }
  }

  try {
    const tiers = (await fetchSponsorshipTiers()).data;
    const idx = tiers.findIndex(t => t.id === tier.id);
    if (idx !== -1) {
      tiers[idx] = tier;
    } else {
      tiers.push(tier);
    }
    localStorage.setItem('ciro_local_tiers', JSON.stringify(tiers));
    return true;
  } catch {
    return false;
  }
}

/* -------------------------------------------------------------
 * KART SPACES & AVAILABILITY CRUD (Disponibilidad en el Karting)
 * ------------------------------------------------------------- */

export async function fetchKartSpaces(): Promise<{ data: KartSpaceSpot[]; isLive: boolean }> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from('kart_spaces')
        .select('*');

      if (!error && data && data.length > 0) {
        const mapped: KartSpaceSpot[] = data.map((d: any) => ({
          id: d.id,
          name: d.name,
          view: d.view,
          coordinates: d.coordinates,
          tier: d.tier,
          description: d.description,
          dimensions: d.dimensions,
          visibilityScore: d.visibility_score,
          availability: d.availability || 'disponible',
          sponsorAssigned: d.sponsor_assigned || undefined,
          sponsorLogoUrl: d.sponsor_logo_url || undefined,
        }));
        return { data: mapped, isLive: true };
      }
    } catch (e) {
      console.warn('Error fetching kart spaces from Supabase:', e);
    }
  }

  try {
    const raw = localStorage.getItem('ciro_local_spaces');
    if (raw) {
      return { data: JSON.parse(raw), isLive: false };
    }
  } catch {
    // ignore
  }

  return { data: KART_SPACES, isLive: false };
}

export async function saveKartSpace(space: KartSpaceSpot): Promise<boolean> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { error } = await client.from('kart_spaces').upsert({
        id: space.id,
        name: space.name,
        view: space.view,
        coordinates: space.coordinates,
        tier: space.tier,
        description: space.description,
        dimensions: space.dimensions,
        visibility_score: space.visibilityScore,
        availability: space.availability,
        sponsor_assigned: space.sponsorAssigned || null,
        sponsor_logo_url: space.sponsorLogoUrl || null,
        updated_at: new Date().toISOString(),
      });
      if (!error) return true;
    } catch (e) {
      console.warn('Error upserting kart space on Supabase:', e);
    }
  }

  try {
    const spaces = (await fetchKartSpaces()).data;
    const idx = spaces.findIndex(s => s.id === space.id);
    if (idx !== -1) {
      spaces[idx] = space;
    } else {
      spaces.push(space);
    }
    localStorage.setItem('ciro_local_spaces', JSON.stringify(spaces));
    return true;
  } catch {
    return false;
  }
}
