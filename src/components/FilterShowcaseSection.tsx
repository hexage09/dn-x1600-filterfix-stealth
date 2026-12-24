import { useState } from 'react';
import { Disc3, Sliders, Sparkles } from 'lucide-react';
import { FILTER_CHARACTERS } from '../data/firmwareMeta';
import type { TranslationDictionary } from '../i18n/translations';

interface FilterShowcaseSectionProps {
  t: TranslationDictionary;
}

export function FilterShowcaseSection({ t }: FilterShowcaseSectionProps) {
  const { filters } = t;
  const [mode, setMode] = useState<'normal' | 'isolator'>('isolator');
  const [focusedFilterId, setFocusedFilterId] = useState<string>('ACID');

  const isRelatedNote = (noteId: string) => {
    if (noteId === 'ISO') return mode === 'isolator';
    if (noteId === 'XONE') {
      return ['XONE1', 'XONE2', 'ACID', 'ECSTSY'].includes(focusedFilterId);
    }
    return noteId === focusedFilterId;
  };

  return (
    <section id="filters" className="scroll-mt-24 py-16 md:py-20 border-t border-slate-800/80">
      <div className="max-w-6xl mx-auto px-6 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-mono tracking-wider uppercase text-blue-400">
              03 · Filter Architecture
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
              {filters.sectionTitle}
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">{filters.sectionSubtitle}</p>
          </div>

          {/* Mixer VFD Menu Path Readout */}
          <div className="rounded-xl border border-cyan-400/30 bg-[#07111E] px-5 py-3.5 shrink-0 space-y-1">
            <p className="text-xs text-slate-400">{filters.menuPathLabel}</p>
            <p className="font-mono text-sm font-semibold text-cyan-300">{filters.menuPathValue}</p>
          </div>
        </div>

        {/* Interactive Mode Switcher + 12-Character Hardware Matrix */}
        <div className="rounded-xl border border-slate-800 bg-[#0F1624] p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#080D17] border border-slate-800 self-start">
              <button
                type="button"
                onClick={() => setMode('normal')}
                className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'normal'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {filters.normalTab}
              </button>
              <button
                type="button"
                onClick={() => setMode('isolator')}
                className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'isolator'
                    ? 'bg-cyan-500 text-slate-950'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {filters.isolatorTab}
              </button>
            </div>

            <div className="text-xs text-amber-300 font-medium flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{filters.favoriteNote}</span>
            </div>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed max-w-4xl">
            {mode === 'normal' ? filters.normalSummary : filters.isolatorSummary}
          </p>

          {/* 12 Filter Pad Grid styled after DN-X illuminated pads */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {FILTER_CHARACTERS.map((fc) => {
              const displayLabel = mode === 'normal' ? fc.normalLabel : fc.isolatorLabel;
              const isSelected = focusedFilterId === fc.id;
              return (
                <button
                  key={fc.id}
                  type="button"
                  onClick={() => setFocusedFilterId(fc.id)}
                  className={`rounded-lg border px-3.5 py-4 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-cyan-400 bg-cyan-950/35 text-cyan-100'
                      : fc.isFavorite
                      ? 'border-amber-400/45 bg-[#151520] hover:border-amber-400/80 text-white'
                      : 'border-slate-800 bg-[#0A101C] hover:border-blue-500/50 text-slate-200'
                  }`}
                >
                  <div className="font-mono text-sm md:text-base font-bold tracking-wide whitespace-pre">
                    {displayLabel}
                  </div>
                  <div className="mt-1.5 text-[11px] text-slate-400 flex items-center justify-between">
                    <span>{mode === 'normal' ? 'NORM' : 'ISO'}</span>
                    {fc.isFavorite && (
                      <span className="text-amber-300 font-semibold">★ FAV</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 8-Bit Spirit + v3.1 Tuning Notes Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 8-Bit Manual Discovery Philosophy */}
          <div className="lg:col-span-4 rounded-xl border border-blue-500/35 bg-[#0C1526] p-6 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-blue-300">
                <Disc3 className="w-5 h-5" />
                <span className="text-xs font-mono uppercase tracking-wider">8-Bit Manual Spirit</span>
              </div>
              <h3 className="text-xl font-bold text-white">{filters.spiritTitle}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{filters.spiritBody}</p>
            </div>
            <div className="rounded-lg border border-amber-400/30 bg-[#141310] p-4 space-y-1">
              <p className="text-xs font-mono text-amber-300">{filters.favoriteTag}</p>
              <p className="text-sm font-semibold text-white">ACID · ACID i · TUBE · TUBE i</p>
            </div>
          </div>

          {/* v3.1 Dev Tuning Notes */}
          <div className="lg:col-span-8 rounded-xl border border-slate-800 bg-[#0F1624] p-6 space-y-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-cyan-300">
                <Sliders className="w-4 h-4" />
                <span className="text-xs font-mono uppercase tracking-wider">v3.1 Tuning Log</span>
              </div>
              <h3 className="text-xl font-bold text-white">{filters.tuningTitle}</h3>
              <p className="text-sm text-slate-400">{filters.tuningLead}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {filters.tuningItems.map((item) => {
                const active = isRelatedNote(item.id);
                return (
                  <div
                    key={item.id}
                    className={`rounded-lg border p-4 space-y-1.5 transition-colors ${
                      active
                        ? 'border-cyan-400/55 bg-cyan-950/20'
                        : 'border-slate-800/90 bg-[#0A101B]'
                    }`}
                  >
                    <h4 className="font-mono text-sm font-bold text-cyan-200">{item.name}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
