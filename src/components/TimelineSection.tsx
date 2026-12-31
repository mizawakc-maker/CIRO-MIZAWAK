import React, { useState } from 'react';
import { Calendar, Trophy, ChevronRight, Award, Zap, Sparkles } from 'lucide-react';
import { TIMELINE_MILESTONES, TimelineMilestone } from '../data/pilotData';

export const TimelineSection: React.FC = () => {
  const [selectedMilestone, setSelectedMilestone] = useState<TimelineMilestone>(
    TIMELINE_MILESTONES[TIMELINE_MILESTONES.length - 2] // Default to 2025 (great debut year)
  );

  return (
    <section id="trayectoria" className="py-24 bg-[#08090C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-red-500 mb-2">
            <span className="w-8 h-[2px] bg-red-600 inline-block" />
            SECCIÓN 03 / LÍNEA DE TIEMPO
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black italic uppercase tracking-tight text-white font-racing leading-none">
            TRAYECTORIA <span className="text-red-500">DEPORTIVA</span>
          </h2>
          <p className="mt-3 text-neutral-400 max-w-2xl text-base">
            Evolución constante año a año: desde sus primeros podios hasta la lucha por títulos provinciales y el ascenso a la Junior A.
          </p>
        </div>

        {/* Interactive Year Selector Bar */}
        <div className="mb-12 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-red-600">
          <div className="flex items-center min-w-max gap-2 border-b border-white/10 pb-4">
            {TIMELINE_MILESTONES.map((item) => {
              const isSelected = selectedMilestone.year === item.year;
              return (
                <button
                  key={item.year}
                  onClick={() => setSelectedMilestone(item)}
                  className={`group px-4 py-2.5 rounded-sm transition-all text-left flex flex-col cursor-pointer border ${
                    isSelected
                      ? 'bg-red-600 border-red-500 text-white shadow-lg shadow-red-600/30 scale-105'
                      : 'bg-neutral-900/80 border-white/10 text-neutral-400 hover:text-white hover:bg-neutral-800'
                  }`}
                >
                  <span className={`text-base sm:text-lg font-black font-racing italic ${isSelected ? 'text-white' : 'text-neutral-300'}`}>
                    {item.year}
                  </span>
                  <span className={`text-[10px] font-mono uppercase tracking-wider truncate max-w-[130px] ${isSelected ? 'text-red-100' : 'text-neutral-500'}`}>
                    {item.categoryBadge}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Milestone Hero Card */}
        <div className="bg-gradient-to-br from-[#11141E] via-[#0E1017] to-[#0A0B10] border border-white/10 p-6 sm:p-8 rounded-sm shadow-2xl relative overflow-hidden mb-16">
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-6">
            <div className="flex items-baseline gap-4">
              <span className="text-5xl sm:text-7xl font-black italic text-red-500 font-racing">
                {selectedMilestone.year}
              </span>
              <div>
                <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-neutral-400 bg-white/5 px-2.5 py-0.5 rounded-sm border border-white/10">
                  {selectedMilestone.categoryBadge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold uppercase text-white font-racing mt-1">
                  {selectedMilestone.title}
                </h3>
              </div>
            </div>

            {selectedMilestone.isSpecial && (
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-sm w-fit">
                <Sparkles className="w-3.5 h-3.5" /> AÑO CLAVE DE EVOLUCIÓN
              </div>
            )}
          </div>

          <p className="text-neutral-300 text-base sm:text-lg leading-relaxed mb-6 max-w-4xl">
            {selectedMilestone.summary}
          </p>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-3">
              HITOS Y RESULTADOS CONFIRMADOS:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {selectedMilestone.highlights.map((h, i) => (
                <div key={i} className="flex items-center gap-2.5 p-3 bg-white/5 rounded-sm border border-white/5">
                  <Trophy className="w-4 h-4 text-red-500 shrink-0" />
                  <span className="text-xs sm:text-sm text-neutral-200 font-medium">
                    {h}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Complete Chronological Progression Grid */}
        <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-6 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-red-500" />
          CRONOLOGÍA COMPLETA DE ANTECEDENTES DEPORTIVOS (2017 – 2026)
        </h3>

        <div className="relative border-l-2 border-red-600/30 ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-10">
          {TIMELINE_MILESTONES.map((milestone, idx) => {
            const isCurrent = selectedMilestone.year === milestone.year;
            return (
              <div
                key={milestone.year}
                onClick={() => setSelectedMilestone(milestone)}
                className={`relative group cursor-pointer transition-all ${
                  isCurrent ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                }`}
              >
                {/* Timeline node */}
                <div
                  className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 transition-all ${
                    isCurrent
                      ? 'bg-red-600 border-white ring-4 ring-red-600/30'
                      : 'bg-[#08090C] border-red-500 group-hover:bg-red-500'
                  }`}
                />

                <div className="p-5 bg-neutral-900/60 border border-white/5 rounded-sm hover:border-white/20 transition-all hover:bg-neutral-900/90">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xl sm:text-2xl font-black italic text-white font-racing tracking-tight">
                      {milestone.year}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-red-400 bg-red-950/40 border border-red-900/50 px-2 py-0.5 rounded-sm">
                      {milestone.categoryBadge}
                    </span>
                  </div>

                  <h4 className="text-base sm:text-lg font-bold text-neutral-200 uppercase font-racing mb-1">
                    {milestone.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    {milestone.summary}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
