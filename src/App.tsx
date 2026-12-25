/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ArrowDown, Bot, Globe, ShieldAlert, Sliders } from 'lucide-react';
import { CommunityBoardSection } from './components/CommunityBoardSection';
import { DemoVideoMiniPlayer } from './components/DemoVideoMiniPlayer';
import { DiffStudioEasterEgg } from './components/DiffStudioEasterEgg';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FilterShowcaseSection } from './components/FilterShowcaseSection';
import { PatcherSection } from './components/PatcherSection';
import { SafetySection } from './components/SafetySection';
import { VersionsSection } from './components/VersionsSection';
import { SUPPORTED_LOCALES, TRANSLATIONS, type Locale } from './i18n/translations';
import { normalizePatchManifest, type PatchManifest } from './utils/patchEngine';

const BASE_URL = import.meta.env.BASE_URL || './';
const HERO_IMAGE_PATH = `${BASE_URL}src/assets/images/dn_x1600_popart_hero_1798099980852.jpg`;

const VALID_LOCALE_SET = new Set<string>(SUPPORTED_LOCALES.map((l) => l.code));

function getInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem('dnx1600_lang');
    if (saved && VALID_LOCALE_SET.has(saved)) {
      return saved as Locale;
    }
  } catch {
    // ignore storage restriction
  }
  return 'en';
}

declare global {
  interface Window {
    __DNX1600_PATCHES_V34__?: unknown;
  }
}

export default function App() {
  const [lang, setLang] = useState<Locale>(getInitialLocale);
  const [manifest, setManifest] = useState<PatchManifest | null>(null);
  const [manifestSource, setManifestSource] = useState<'auto' | 'manual' | 'studio' | null>(null);
  const [easterEggOpen, setEasterEggOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('admin') === '1';
  });
  const [heroImgError, setHeroImgError] = useState(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('dnx1600_lang', lang);
    } catch {
      // ignore storage restriction
    }
  }, [lang]);

  useEffect(() => {
    let active = true;
    async function autoLoadPatches() {
      const preloaded = normalizePatchManifest(window.__DNX1600_PATCHES_V34__);
      if (preloaded) {
        if (active) {
          setManifest(preloaded);
          setManifestSource('auto');
        }
        return;
      }

      const candidateUrls = Array.from(
        new Set([`${BASE_URL}patches_v34.json`, './patches_v34.json']),
      );

      for (const url of candidateUrls) {
        try {
          const res = await fetch(url, { cache: 'no-store' });
          if (!res.ok) continue;
          const json = await res.json();
          const normalized = normalizePatchManifest(json);
          if (active && normalized) {
            setManifest(normalized);
            setManifestSource('auto');
            return;
          }
        } catch {
          // try next candidate URL
        }
      }
    }
    autoLoadPatches();
    return () => {
      active = false;
    };
  }, []);

  const handleOpenEasterEggAndScroll = () => {
    setEasterEggOpen(true);
    setTimeout(() => {
      document.getElementById('service-mode-studio')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const handleHotLoadManifest = (nextManifest: PatchManifest) => {
    setManifest(nextManifest);
    setManifestSource('studio');
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#080C14] text-slate-100 overflow-x-hidden">
        {/* Top Bar: Strict 3-Zone Contract */}
        <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#080C14]/92 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 md:gap-8">
            {/* Zone 1: Single-line Brand Wordmark */}
            <a
              href="#top"
              className="font-display text-base sm:text-lg font-bold tracking-tight text-white hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.brand}
            </a>

            {/* Zone 2: 5 Concise Single-Line Navigation Links */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-slate-300">
              <a
                href="#safety"
                className="hover:text-rose-300 transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.safety}
              </a>
              <a
                href="#patcher"
                className="hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.patcher}
              </a>
              <a
                href="#filters"
                className="hover:text-blue-300 transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.filters}
              </a>
              <a
                href="#versions"
                className="hover:text-blue-300 transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.versions}
              </a>
              <a
                href="#board"
                className="hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.board}
              </a>
            </nav>

            {/* Zone 3: Single Primary Global Action (7-Language Switcher) */}
            <div className="flex items-center shrink-0">
              <div className="relative inline-flex items-center">
                <Globe className="w-3.5 h-3.5 text-cyan-300 pointer-events-none absolute left-3" />
                <select
                  aria-label="Select language"
                  value={lang}
                  onChange={(e) => setLang(e.target.value as Locale)}
                  className="appearance-none pl-8 pr-7 py-2 rounded-lg border border-blue-500/45 bg-[#0D1A33] hover:bg-[#122447] text-xs font-mono font-semibold text-cyan-100 focus:outline-none focus:border-cyan-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {SUPPORTED_LOCALES.map((loc) => (
                    <option key={loc.code} value={loc.code} className="bg-[#0B1220] text-slate-100">
                      {loc.shortCode} · {loc.nativeLabel}
                    </option>
                  ))}
                </select>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 text-[10px] text-cyan-300"
                >
                  ▾
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <main id="top">
          <section className="py-10 md:py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* Left Content Column */}
                <div className="lg:col-span-7 flex flex-col justify-between gap-6 min-w-0">
                  <div className="space-y-5">
                    {/* Authentic DN-X1600 VFD Display Simulation */}
                    <div className="rounded-xl border border-cyan-400/35 bg-[#050D17] px-4 sm:px-5 py-3.5 space-y-1 max-w-xl">
                      <p className="font-mono text-sm md:text-base font-bold tracking-wider text-cyan-300 break-words">
                        {t.hero.vfdLine1}
                      </p>
                      <p className="font-mono text-[11px] tracking-wider text-blue-300/80 break-words">
                        {t.hero.vfdLine2}
                      </p>
                    </div>

                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15] break-words">
                      {t.hero.headline}
                    </h1>

                    {/* Honest AI Disclosure — Immediately Visible Above the Fold */}
                    <div className="rounded-xl border border-amber-400/45 bg-amber-950/25 p-4 flex items-start gap-3">
                      <Bot className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="text-xs sm:text-sm font-bold text-amber-200 break-words">
                          {t.hero.aiDisclosureTitle}
                        </p>
                        <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed break-words">
                          {t.hero.aiDisclosureBody}
                        </p>
                      </div>
                    </div>

                    {/* Playful DJM commentary + Warm Tribute */}
                    <div className="space-y-3 max-w-2xl">
                      <p className="text-base md:text-lg text-cyan-200 font-medium leading-relaxed break-words">
                        {t.hero.subline}
                      </p>
                      <p className="text-sm md:text-base text-slate-300 leading-relaxed break-words">
                        {t.hero.tributeLead} {t.hero.tributeBody}
                      </p>
                    </div>
                  </div>

                  {/* Primary & Secondary Actions */}
                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <a
                      href="#patcher"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <Sliders className="w-4 h-4" />
                      <span>{t.hero.primaryCta}</span>
                    </a>
                    <a
                      href="#safety"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-rose-500/45 bg-rose-950/25 hover:bg-rose-950/40 text-rose-200 text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <ShieldAlert className="w-4 h-4 text-rose-400" />
                      <span>{t.hero.secondaryCta}</span>
                      <ArrowDown className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Right Hardware Visual Column */}
                <div className="lg:col-span-5 flex items-stretch">
                  <div className="w-full max-w-[440px] mx-auto lg:max-w-none flex flex-col rounded-2xl overflow-hidden border border-blue-500/35 bg-[#0A1120] shadow-2xl shadow-blue-950/30">
                    <div className="relative flex-1 aspect-[2/3] w-full overflow-hidden bg-[#0D1628]">
                      {!heroImgError ? (
                        <img
                          src={HERO_IMAGE_PATH}
                          alt="Pop-art comic illustration of the Denon DN-X1600 DJ mixer displaying Filter Holic (～'ω' )～ on its VFD screen"
                          referrerPolicy="no-referrer"
                          onError={() => setHeroImgError(true)}
                          className="w-full h-full object-cover object-center"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0A1529] via-[#0B1220] to-[#060A12]">
                          <Sliders className="w-10 h-10 text-cyan-400 mb-3" />
                          <p className="font-mono text-sm text-cyan-300">DENON DN-X1600</p>
                          <p className="font-mono text-xs text-slate-400 mt-1">
                            Filter Holic(～&apos;ω&apos;　)～
                          </p>
                        </div>
                      )}
                    </div>
                    <div className="border-t border-blue-500/25 bg-[#070D18] px-5 py-3.5 shrink-0">
                      <p className="font-mono text-xs text-cyan-300 tracking-wide">
                        DN-X1600 · 16-YEAR HARDWARE TRIBUTE
                      </p>
                      <p className="text-xs text-slate-300 mt-1">
                        VFD Cyan · Cobalt LED · 24-Bit 8-In/8-Out USB Audio
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Compact Real-Hardware Play Demo Mini-Window */}
              <DemoVideoMiniPlayer lang={lang} />

              {/* Full-Width 4-Column Hardware Spec Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-xl border border-slate-800 bg-[#0F1624] px-5 py-4 space-y-1">
                  <p className="text-xs text-slate-400">{t.hero.stats.filtersLabel}</p>
                  <p className="font-mono text-lg font-bold text-cyan-300 tabular-nums">
                    {t.hero.stats.filtersValue}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#0F1624] px-5 py-4 space-y-1">
                  <p className="text-xs text-slate-400">{t.hero.stats.buildsLabel}</p>
                  <p className="font-mono text-lg font-bold text-blue-300 tabular-nums">
                    {t.hero.stats.buildsValue}
                  </p>
                </div>
                <div className="rounded-xl border border-amber-500/35 bg-[#13110D] px-5 py-4 space-y-1">
                  <p className="text-xs text-amber-300/80">{t.hero.stats.statusLabel}</p>
                  <p className="font-mono text-lg font-bold text-amber-300 tabular-nums">
                    {t.hero.stats.statusValue}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#0F1624] px-5 py-4 space-y-1">
                  <p className="text-xs text-slate-400">{t.hero.stats.usbLabel}</p>
                  <p className="font-mono text-lg font-bold text-emerald-300 tabular-nums">
                    {t.hero.stats.usbValue}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 01: ADHD-Friendly Color-Coded Safety Guide */}
          <SafetySection t={t} />

          {/* 02: Official Download Link + Local Browser Patcher */}
          <PatcherSection
            t={t}
            lang={lang}
            manifest={manifest}
            manifestSource={manifestSource}
            onManifestLoaded={(m, src) => {
              setManifest(m);
              setManifestSource(src);
            }}
            onOpenEasterEgg={handleOpenEasterEggAndScroll}
          />

          {/* 03: 24 Filter Variations + 8-Bit Spirit + Tuning Notes + Collapsible DSP Specs */}
          <FilterShowcaseSection t={t} lang={lang} />

          {/* 04: Version Comparison (A/B/C) + Official SHA-256 Hashes */}
          <VersionsSection t={t} />

          {/* 05: Live Community Bulletin Board (Anonymous / Named + Emoji) */}
          <CommunityBoardSection t={t} lang={lang} />
        </main>

        {/* Quiet Tribute Footer + Hidden Hardware-Nerd Easter Egg */}
        <footer className="border-t border-slate-800/80 bg-[#060910] py-12">
          <div className="max-w-6xl mx-auto px-6 space-y-6">
            <div className="space-y-2">
              <p className="font-display text-base font-bold text-cyan-300">
                {t.footer.closingMotto}
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">{t.footer.respectLine}</p>
              <p className="text-xs text-slate-500 leading-relaxed">{t.footer.disclaimerLine}</p>
            </div>

            {/* Hidden Easter Egg: 2-File Binary Diff & Patch JSON Builder */}
            <DiffStudioEasterEgg
              t={t}
              isOpen={easterEggOpen}
              onToggle={setEasterEggOpen}
              onHotLoadManifest={handleHotLoadManifest}
            />
          </div>
        </footer>
      </div>
    </ErrorBoundary>
  );
}
