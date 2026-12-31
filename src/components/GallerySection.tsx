import React, { useState, useEffect } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight, MapPin, ChevronDown, ChevronUp } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/pilotData';
import { fetchGalleryPhotos } from '../lib/supabase';

interface GallerySectionProps {
  onOpenAdmin?: () => void;
  refreshTrigger?: number;
}

const INITIAL_VISIBLE_ALL = 12;

export const GallerySection: React.FC<GallerySectionProps> = ({ 
  refreshTrigger = 0 
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  const [allPhotos, setAllPhotos] = useState<GalleryItem[]>(GALLERY_ITEMS);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetchGalleryPhotos().then(res => {
      if (res.data && res.data.length > 0) {
        setAllPhotos(res.data);
      }
    });
  }, [refreshTrigger]);

  const filteredPhotos = selectedCategory === 'todos'
    ? allPhotos
    : allPhotos.filter(item => item.category === selectedCategory);

  const visiblePhotos = selectedCategory === 'todos' && !showAll
    ? filteredPhotos.slice(0, INITIAL_VISIBLE_ALL)
    : filteredPhotos;

  const categories = [
    { id: 'todos', label: 'Todas las fotos', count: allPhotos.length },
    { id: 'competencia', label: 'En competencia', count: allPhotos.filter(p => p.category === 'competencia').length },
    { id: 'kart', label: 'En el kart', count: allPhotos.filter(p => p.category === 'kart').length },
    { id: 'podios', label: 'Podios y victorias', count: allPhotos.filter(p => p.category === 'podios').length },
    { id: 'equipo', label: 'Equipo y preparación', count: allPhotos.filter(p => p.category === 'equipo').length },
    { id: 'momentos', label: 'Momentos especiales', count: allPhotos.filter(p => p.category === 'momentos').length },
  ];

  const handleNextLightbox = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex + 1) % filteredPhotos.length);
    }
  };

  const handlePrevLightbox = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length);
    }
  };

  // Keyboard support for lightbox
  useEffect(() => {
    if (activeLightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveLightboxIndex(prev => prev === null ? null : (prev + 1) % filteredPhotos.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveLightboxIndex(prev => prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeLightboxIndex, filteredPhotos.length]);

  const handleCategoryChange = (id: string) => {
    setSelectedCategory(id);
    setActiveLightboxIndex(null);
    if (id !== 'todos') {
      setShowAll(false);
    }
  };

  return (
    <section id="galeria" className="py-24 bg-[#08090C] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-red-500 mb-2">
              <span className="w-8 h-[2px] bg-red-600 inline-block" />
              SECCIÓN 07 / REGISTRO VISUAL
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black italic uppercase tracking-tight text-white font-racing leading-none">
              GALERÍA DE <span className="text-red-500">FOTOS OFICIAL</span>
            </h2>
            <p className="mt-3 text-neutral-400 max-w-2xl text-base">
              Archivo oficial en pista, boxes, podios y los inicios deportivos de Ciro Mizawak #38.
            </p>
          </div>
          <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider shrink-0">
            {allPhotos.length} fotografías oficiales
          </div>
        </div>

        {/* Category Filters Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 overflow-x-auto">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-4 py-2 text-xs font-bold uppercase font-racing tracking-wider rounded-xs transition-colors cursor-pointer border ${
                  isActive
                    ? 'bg-red-600 border-red-500 text-white shadow-md shadow-red-600/30'
                    : 'bg-neutral-900 border-white/5 text-neutral-400 hover:text-white hover:border-white/20'
                }`}
              >
                {cat.label} <span className={isActive ? 'text-white/80' : 'text-neutral-500'}>({cat.count})</span>
              </button>
            );
          })}
        </div>

        {/* Photos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePhotos.map((photo, idx) => (
            <div
              key={photo.id}
              onClick={() => setActiveLightboxIndex(idx)}
              className="group relative h-80 rounded-sm overflow-hidden bg-neutral-950 border border-white/10 hover:border-red-600 transition-all duration-300 shadow-xl cursor-pointer flex flex-col justify-end"
            >
              <img
                src={photo.image}
                alt={photo.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 filter brightness-95 group-hover:brightness-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Top Tag */}
              <div className="absolute top-3 left-3 z-10">
                <span className="text-[10px] font-mono uppercase bg-black/75 text-red-400 border border-white/10 px-2 py-0.5 rounded-xs">
                  {photo.categoryLabel}
                </span>
              </div>

              {/* Hover Zoom Icon */}
              <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-red-600 p-1.5 rounded-xs text-white">
                <Maximize2 className="w-3.5 h-3.5" />
              </div>

              {/* Bottom Details */}
              <div className="relative z-10 p-5">
                <span className="text-xs text-neutral-300 font-mono flex items-center gap-1 mb-1">
                  <MapPin className="w-3 h-3 text-red-500" /> {photo.circuit}
                </span>
                <h4 className="text-lg font-bold uppercase text-white font-racing leading-tight">
                  {photo.title}
                </h4>
                <p className="text-xs text-neutral-300 mt-1 line-clamp-1">
                  {photo.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Expand / Collapse button when viewing all photos */}
        {selectedCategory === 'todos' && filteredPhotos.length > INITIAL_VISIBLE_ALL && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setShowAll(prev => !prev)}
              className="inline-flex items-center gap-2 px-7 py-3 bg-neutral-900 hover:bg-red-600 text-white border border-white/15 hover:border-red-500 rounded-xs font-racing uppercase italic font-bold text-sm tracking-wider transition-all cursor-pointer"
            >
              {showAll ? (
                <>
                  Mostrar menos fotos <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  Ver todas las fotos ({filteredPhotos.length}) <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeLightboxIndex !== null && filteredPhotos[activeLightboxIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-lg"
          onClick={() => setActiveLightboxIndex(null)}
        >
          <div className="absolute top-6 left-6 z-20 px-3 py-1 bg-white/10 text-neutral-200 text-xs font-mono rounded-xs">
            {activeLightboxIndex + 1} / {filteredPhotos.length}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveLightboxIndex(null);
            }}
            className="absolute top-6 right-6 z-20 p-3 bg-white/10 hover:bg-red-600 text-white rounded-full transition-colors cursor-pointer"
            aria-label="Cerrar vista completa"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePrevLightbox();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-black/60 hover:bg-red-600 text-white rounded-full border border-white/10 transition-colors cursor-pointer"
            aria-label="Foto anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNextLightbox();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-black/60 hover:bg-red-600 text-white rounded-full border border-white/10 transition-colors cursor-pointer"
            aria-label="Foto siguiente"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            className="max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative max-h-[75vh] overflow-hidden rounded-sm border border-white/20 shadow-2xl">
              <img
                src={filteredPhotos[activeLightboxIndex].image}
                alt={filteredPhotos[activeLightboxIndex].title}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>

            <div className="mt-4 text-center max-w-2xl px-4">
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-neutral-400 mb-1">
                <span>{filteredPhotos[activeLightboxIndex].categoryLabel}</span>
                <span>·</span>
                <span>{filteredPhotos[activeLightboxIndex].circuit}</span>
                <span>·</span>
                <span>{filteredPhotos[activeLightboxIndex].dateOrYear}</span>
              </div>
              <h3 className="text-2xl font-bold uppercase text-white font-racing">
                {filteredPhotos[activeLightboxIndex].title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 mt-2">
                {filteredPhotos[activeLightboxIndex].description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
