import { AlertTriangle, Clock, ExternalLink, Headphones, HeartHandshake, ShieldAlert, Volume2 } from 'lucide-react';
import { WHATMEANSGITHUB_REPO_URL } from '../data/firmwareMeta';
import type { TranslationDictionary } from '../i18n/translations';

interface SafetySectionProps {
  t: TranslationDictionary;
}

export function SafetySection({ t }: SafetySectionProps) {
  const { safety } = t;

  return (
    <section id="safety" className="scroll-mt-24 py-16 md:py-20 border-t border-slate-800/80">
      <div className="max-w-6xl mx-auto px-6 space-y-8">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-mono tracking-wider uppercase text-rose-400">
            01 · Safety &amp; Risk Protocol
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
            {safety.sectionTitle}
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">{safety.sectionSubtitle}</p>
        </div>

        {/* High-Visibility Summary Banner */}
        <div className="rounded-xl border border-rose-500/45 bg-rose-950/25 p-5 sm:p-6 flex flex-col md:flex-row md:items-center gap-4 sm:gap-5">
          <div className="shrink-0 w-12 h-12 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-300">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div className="min-w-0 flex-1 space-y-1.5">
            <h3 className="text-lg md:text-xl font-bold text-rose-200 break-words">
              {safety.bannerHeadline}
            </h3>
            <p className="text-sm md:text-base text-rose-100/90 leading-relaxed break-words">
              {safety.bannerBody}
            </p>
          </div>
        </div>

        {/* 4 Color-Coded Scannable Cards (ADHD-friendly, zero thick border-l-4, crisp 1px all-around tinted borders) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Hearing, Pets, Children (Crimson Red) */}
          <article className="rounded-xl border border-rose-500/40 bg-[#140D15] p-5 sm:p-6 space-y-4 min-w-0">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-mono font-semibold tracking-wider text-rose-400">
                {safety.cards.hearing.label}
              </span>
              <Volume2 className="w-5 h-5 text-rose-400 shrink-0" />
            </div>
            <h3 className="text-xl font-bold text-white break-words">
              {safety.cards.hearing.title}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-200 leading-relaxed">
              {safety.cards.hearing.points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 flex-1 break-words">{point}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Card 2: 10-Day-Old Prototype & Home-Only Rule (Amber) */}
          <article className="rounded-xl border border-amber-500/40 bg-[#14120D] p-5 sm:p-6 space-y-4 min-w-0">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-mono font-semibold tracking-wider text-amber-400">
                {safety.cards.prototype.label}
              </span>
              <Clock className="w-5 h-5 text-amber-400 shrink-0" />
            </div>
            <h3 className="text-xl font-bold text-white break-words">
              {safety.cards.prototype.title}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-200 leading-relaxed">
              {safety.cards.prototype.points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 flex-1 break-words">{point}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Card 3: Headphone -10 dB Survival Tip (Denon Blue / Cyan) */}
          <article className="rounded-xl border border-sky-500/40 bg-[#0C1524] p-5 sm:p-6 space-y-4 min-w-0">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-mono font-semibold tracking-wider text-sky-400">
                {safety.cards.headphone.label}
              </span>
              <Headphones className="w-5 h-5 text-sky-400 shrink-0" />
            </div>
            <h3 className="text-xl font-bold text-white break-words">
              {safety.cards.headphone.title}
            </h3>
            <div className="rounded-lg border border-sky-400/30 bg-[#07101C] px-4 py-3 space-y-1">
              <p className="text-xs text-sky-300/80 font-medium">{safety.cards.headphone.pathLabel}</p>
              <p className="font-mono text-xs md:text-sm text-cyan-200 leading-relaxed break-words">
                {safety.cards.headphone.pathValue}
              </p>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-200 leading-relaxed">
              {safety.cards.headphone.points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 flex-1 break-words">{point}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Card 4: Known EFX Quirks on A & C (Violet) */}
          <article className="rounded-xl border border-purple-500/40 bg-[#130E1D] p-5 sm:p-6 space-y-4 min-w-0">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-mono font-semibold tracking-wider text-purple-300">
                {safety.cards.efxQuirks.label}
              </span>
              <AlertTriangle className="w-5 h-5 text-purple-300 shrink-0" />
            </div>
            <h3 className="text-xl font-bold text-white break-words">
              {safety.cards.efxQuirks.title}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-200 leading-relaxed">
              {safety.cards.efxQuirks.points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 flex-1 break-words">{point}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Mac USB + whatmeansgithub Tribute Card (Mobile-Safe Wrapping) */}
        <div className="rounded-xl border border-blue-500/35 bg-[#0D1628] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 overflow-hidden">
          <div className="flex items-start gap-3.5 sm:gap-4 min-w-0 flex-1">
            <div className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-cyan-300 mt-0.5">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1 space-y-1.5">
              <h3 className="text-base sm:text-lg font-bold text-blue-200 break-words">
                {safety.macCreditTitle}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed max-w-3xl break-words">
                {safety.macCreditBody}
              </p>
            </div>
          </div>
          <a
            href={WHATMEANSGITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-blue-400/40 bg-blue-600/15 hover:bg-blue-600/25 text-blue-200 text-sm font-semibold transition-colors text-center break-words"
          >
            <span className="break-words">{safety.macCreditLink}</span>
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
