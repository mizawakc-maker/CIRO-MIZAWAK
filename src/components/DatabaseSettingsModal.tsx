import React, { useState, useEffect } from 'react';
import { 
  Database, X, Check, Copy, CheckCheck, RefreshCw, 
  ExternalLink, Shield, AlertTriangle, Key, Globe, FileCode 
} from 'lucide-react';
import { 
  getStoredSupabaseConfig, 
  saveCustomSupabaseConfig, 
  clearCustomSupabaseConfig, 
  testSupabaseConnection 
} from '../lib/supabase';

interface DatabaseSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfigChanged?: () => void;
}

export const DatabaseSettingsModal: React.FC<DatabaseSettingsModalProps> = ({ 
  isOpen, 
  onClose,
  onConfigChanged 
}) => {
  const [supabaseUrl, setSupabaseUrl] = useState('');
  const [anonKey, setAnonKey] = useState('');
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [copiedSql, setCopiedSql] = useState(false);
  const [activeTab, setActiveTab] = useState<'config' | 'sql'>('config');

  const config = getStoredSupabaseConfig();

  useEffect(() => {
    if (isOpen) {
      setSupabaseUrl(config.url);
      setAnonKey(config.anonKey);
      setTestResult(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleTestAndSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setTesting(true);
    setTestResult(null);

    const res = await testSupabaseConnection(supabaseUrl, anonKey);
    setTesting(false);
    setTestResult(res);

    if (res.success || supabaseUrl.trim()) {
      saveCustomSupabaseConfig(supabaseUrl, anonKey);
      if (onConfigChanged) onConfigChanged();
    }
  };

  const handleResetToLocal = () => {
    clearCustomSupabaseConfig();
    setSupabaseUrl('');
    setAnonKey('');
    setTestResult({
      success: true,
      message: 'Modo Almacenamiento Local activado. Las propuestas se guardan de forma segura en este navegador.',
    });
    if (onConfigChanged) onConfigChanged();
  };

  const sqlCode = `-- TABLA: sponsors_requests (Consultas del formulario)
create table if not exists public.sponsors_requests (
    id uuid primary key default gen_random_uuid(),
    full_name text not null,
    company text not null,
    email text not null,
    phone text not null,
    proposal_type text not null,
    message text not null,
    status text not null default 'pendiente',
    estimated_amount text,
    notes text,
    created_at timestamp with time zone default now() not null
);

-- TABLA: sponsorship_tiers (Niveles de patrocinio)
create table if not exists public.sponsorship_tiers (
    id text primary key,
    name text not null,
    tagline text not null,
    kart_location text not null,
    suit_location text not null,
    social_exposure text not null,
    commercial_benefits jsonb not null default '[]'::jsonb,
    suggested_investment text not null,
    popular boolean default false,
    display_order integer default 0,
    updated_at timestamp with time zone default now() not null
);

-- TABLA: performance_logs (Línea de tiempo deportiva)
create table if not exists public.performance_logs (
    id uuid primary key default gen_random_uuid(),
    year text not null,
    title text not null,
    category text not null,
    summary text not null,
    circuit text,
    achievement text,
    highlights jsonb not null default '[]'::jsonb,
    is_key_year boolean default false,
    display_order integer default 0,
    created_at timestamp with time zone default now() not null
);

-- RLS: Seguridad por filas
alter table public.sponsors_requests enable row level security;
alter table public.sponsorship_tiers enable row level security;
alter table public.performance_logs enable row level security;

create policy "Insertar consultas público" on public.sponsors_requests for insert with check (true);
create policy "Ver consultas público" on public.sponsors_requests for select using (true);
create policy "Modificar consultas público" on public.sponsors_requests for update using (true);
create policy "Eliminar consultas público" on public.sponsors_requests for delete using (true);

create policy "Ver tiers público" on public.sponsorship_tiers for select using (true);
create policy "Gestionar tiers público" on public.sponsorship_tiers for all using (true);

create policy "Ver performance público" on public.performance_logs for select using (true);
create policy "Gestionar performance público" on public.performance_logs for all using (true);`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(sqlCode);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="bg-[#0D0F17] border border-white/20 rounded-sm max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl relative text-white">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-neutral-900/80">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xs bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-racing font-bold text-lg uppercase tracking-wide text-white">
                INTEGRACIÓN CON BASE DE DATOS SUPABASE
              </h3>
              <p className="text-[11px] font-mono text-neutral-400">
                Almacenamiento en la nube para propuestas de sponsors y galería de Ciro Mizawak #38
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-white rounded-xs hover:bg-white/10"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Banner */}
        <div className="px-6 py-3 bg-black/50 border-b border-white/5 flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${config.isConfigured ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
            <span className="text-neutral-300">
              Estado: <strong className={config.isConfigured ? 'text-emerald-400' : 'text-amber-400'}>
                {config.isConfigured ? 'Conectado a Supabase Cloud' : 'Almacenamiento Local Activo (Fallback)'}
              </strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('config')}
              className={`px-3 py-1 rounded-xs uppercase font-racing text-xs transition-colors cursor-pointer ${
                activeTab === 'config' ? 'bg-red-600 text-white' : 'text-neutral-400 hover:text-white'
              }`}
            >
              Credenciales
            </button>
            <button
              onClick={() => setActiveTab('sql')}
              className={`px-3 py-1 rounded-xs uppercase font-racing text-xs transition-colors cursor-pointer ${
                activeTab === 'sql' ? 'bg-red-600 text-white' : 'text-neutral-400 hover:text-white'
              }`}
            >
              Script SQL (DDL)
            </button>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-5 text-xs">
          {activeTab === 'config' ? (
            <form onSubmit={handleTestAndSave} className="space-y-4">
              <div className="p-4 bg-white/5 border border-white/10 rounded-sm">
                <p className="text-neutral-300 leading-relaxed mb-3">
                  Podés vincular tu proyecto gratuito de <strong className="text-emerald-400">Supabase</strong> ingresando las credenciales de tu panel (<a href="https://supabase.com/dashboard" target="_blank" rel="noopener noreferrer" className="text-red-400 underline inline-flex items-center gap-0.5">Project Settings ➔ API <ExternalLink className="w-3 h-3" /></a>). Si no configurás credenciales, el sistema almacena todas las solicitudes de sponsors localmente de forma 100% operativa.
                </p>

                <div className="space-y-3 font-mono">
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-neutral-400 block mb-1">
                      Project URL (VITE_SUPABASE_URL):
                    </label>
                    <div className="relative">
                      <Globe className="w-4 h-4 text-neutral-500 absolute left-3 top-2.5" />
                      <input
                        type="url"
                        value={supabaseUrl}
                        onChange={(e) => setSupabaseUrl(e.target.value)}
                        placeholder="https://xyzproject.supabase.co"
                        className="w-full bg-black/80 border border-white/15 pl-9 pr-3 py-2 text-xs text-white rounded-xs focus:border-emerald-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-neutral-400 block mb-1">
                      Anon / Public API Key (VITE_SUPABASE_ANON_KEY):
                    </label>
                    <div className="relative">
                      <Key className="w-4 h-4 text-neutral-500 absolute left-3 top-2.5" />
                      <input
                        type="password"
                        value={anonKey}
                        onChange={(e) => setAnonKey(e.target.value)}
                        placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                        className="w-full bg-black/80 border border-white/15 pl-9 pr-3 py-2 text-xs text-white rounded-xs focus:border-emerald-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {testResult && (
                <div className={`p-3 rounded-xs border text-xs font-mono flex items-start gap-2 ${
                  testResult.success
                    ? 'bg-emerald-950/60 border-emerald-700 text-emerald-200'
                    : 'bg-amber-950/60 border-amber-700 text-amber-200'
                }`}>
                  {testResult.success ? (
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  )}
                  <span>{testResult.message}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleResetToLocal}
                  className="px-3 py-2 text-neutral-400 hover:text-white text-xs font-mono underline"
                >
                  Restablecer a Almacenamiento Local
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    disabled={testing}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-racing uppercase italic font-bold text-xs rounded-xs shadow-lg transition-colors cursor-pointer"
                  >
                    {testing ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Verificando...
                      </>
                    ) : (
                      <>
                        <Check className="w-3.5 h-3.5" /> Probar y Guardar Conexión
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <div className="space-y-4 font-mono">
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-neutral-400 uppercase">
                  Script DDL para ejecutar en Supabase SQL Editor:
                </span>
                <button
                  onClick={copyToClipboard}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white rounded-xs text-[11px] font-racing uppercase italic font-bold transition-colors cursor-pointer"
                >
                  {copiedSql ? (
                    <>
                      <CheckCheck className="w-3.5 h-3.5" /> ¡Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copiar Script SQL
                    </>
                  )}
                </button>
              </div>

              <div className="relative">
                <pre className="p-4 bg-black/90 border border-white/10 rounded-xs text-[11px] text-emerald-300 font-mono overflow-x-auto max-h-64 leading-relaxed select-all">
                  {sqlCode}
                </pre>
              </div>

              <p className="text-neutral-400 text-[11px] leading-relaxed">
                <strong>Instrucciones rápidas:</strong> 1) Creá un proyecto gratis en Supabase. 2) Abrí la pestaña <em>SQL Editor</em> en el menú izquierdo. 3) Pegá este script y hacé clic en <em>RUN</em>. 4) Copiá la URL y la Anon Key en la pestaña <em>Credenciales</em>.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
