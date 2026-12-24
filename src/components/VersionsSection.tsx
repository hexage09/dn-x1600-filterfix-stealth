import { useState } from 'react';
import { Check, Copy, Layers } from 'lucide-react';
import { VARIANT_SPECS, type VariantKey } from '../data/firmwareMeta';
import type { TranslationDictionary } from '../i18n/translations';

interface VersionsSectionProps {
  t: TranslationDictionary;
}

export function VersionsSection({ t }: VersionsSectionProps) {
  const { versions } = t;
  const [copiedId, setCopiedId] = useState<VariantKey | null>(null);

  const handleCopyHash = async (key: VariantKey, hash: string) => {
    try {
      await navigator.clipboard.writeText(hash);
      setCopiedId(key);
      setTimeout(() => setCopiedId((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      // Clipboard API fallback ignored safely
    }
  };

  const keys: VariantKey[] = ['A', 'B', 'C'];

  return (
    <section id="versions" className="scroll-mt-24 py-16 md:py-20 border-t border-slate-800/80">
      <div className="max-w-6xl mx-auto px-6 space-y-10">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-mono tracking-wider uppercase text-blue-400">
            04 · Builds &amp; Integrity
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
            {versions.sectionTitle}
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">{versions.sectionSubtitle}</p>
        </div>

        {/* Common Features Strip */}
        <div className="rounded-xl border border-blue-500/30 bg-[#0D1628] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-blue-300">
              <Layers className="w-5 h-5" />
              <h3 className="text-base font-bold text-white">{versions.commonTitle}</h3>
            </div>
            <span className="font-mono text-xs text-cyan-300 tabular-nums">
              {versions.commonLevels}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-200">
            {versions.commonFeatures.map((feat, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-slate-800/90 bg-[#09101D] px-4 py-3 leading-relaxed"
              >
                {feat}
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#0F1624]">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-slate-800 text-xs font-mono text-slate-400">
                <th className="py-3.5 px-5 font-semibold">{versions.tableHeaders.variant}</th>
                <th className="py-3.5 px-5 font-semibold">{versions.tableHeaders.summary}</th>
                <th className="py-3.5 px-5 font-semibold">{versions.tableHeaders.fpu}</th>
                <th className="py-3.5 px-5 font-semibold">{versions.tableHeaders.efx}</th>
                <th className="py-3.5 px-5 font-semibold">{versions.tableHeaders.caution}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-sm">
              {keys.map((key) => {
                const v = versions.variants[key];
                const accentText =
                  key === 'A' ? 'text-rose-300' : key === 'B' ? 'text-cyan-300' : 'text-amber-300';
                return (
                  <tr key={key} className="hover:bg-slate-800/30 transition-colors">
                    <td className={`py-4 px-5 font-display font-bold whitespace-nowrap ${accentText}`}>
                      {v.title}
                    </td>
                    <td className="py-4 px-5 text-slate-300 leading-relaxed max-w-md">{v.summary}</td>
                    <td className="py-4 px-5 font-mono text-xs text-slate-200 whitespace-nowrap">
                      {v.fpuLabel}
                    </td>
                    <td className="py-4 px-5 font-mono text-xs text-slate-200 whitespace-nowrap">
                      {v.efxLabel}
                    </td>
                    <td className={`py-4 px-5 font-mono text-xs font-semibold whitespace-nowrap ${accentText}`}>
                      {v.cautionLabel}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="space-y-1.5 text-sm text-slate-300">
          <p>· {versions.noteB}</p>
          <p>· {versions.noteC}</p>
          <p className="text-amber-300/95">{versions.noteAll}</p>
        </div>

        {/* Official Download Identification & SHA-256 Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {keys.map((key) => {
            const spec = VARIANT_SPECS[key];
            const v = versions.variants[key];
            const borderTone =
              key === 'A'
                ? 'border-rose-500/35'
                : key === 'B'
                ? 'border-cyan-400/40'
                : 'border-amber-400/35';
            const titleTone =
              key === 'A' ? 'text-rose-300' : key === 'B' ? 'text-cyan-300' : 'text-amber-300';

            return (
              <article
                key={key}
                className={`rounded-xl border ${borderTone} bg-[#0F1624] p-5 flex flex-col justify-between gap-4`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className={`text-lg font-bold ${titleTone}`}>{v.title}</h3>
                    <span className="font-mono text-xs text-slate-400">{spec.code}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{v.configLine}</p>

                  <div className="space-y-2 pt-2 border-t border-slate-800/80 text-xs font-mono">
                    <div>
                      <span className="text-slate-500 block">ROM</span>
                      <span className="text-slate-200 break-all">{spec.romFileName}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">VFD / OLED</span>
                      <span className="text-cyan-300">{spec.oledDisplay}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">SHA-256</span>
                      <span className="text-emerald-300/95 break-all leading-relaxed">
                        {spec.sha256}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopyHash(key, spec.sha256)}
                  className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg border border-slate-700 hover:border-blue-400/60 bg-[#0A101B] hover:bg-slate-800 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
                >
                  {copiedId === key ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-300">{versions.copiedHash}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{versions.copyHash}</span>
                    </>
                  )}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
