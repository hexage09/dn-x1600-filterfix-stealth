import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowDown,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  FileArchive,
  FileJson,
  HardDriveDownload,
  Laptop,
  Loader2,
  RotateCcw,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import {
  OFFICIAL_DENON_DOWNLOADS_URL,
  VARIANT_SPECS,
  WHATMEANSGITHUB_README_URL,
  WHATMEANSGITHUB_X1600_URL,
  type VariantKey,
} from '../data/firmwareMeta';
import { FLASH_GUIDE_TRANSLATIONS } from '../i18n/flashGuideTranslations';
import type { Locale, TranslationDictionary } from '../i18n/translations';
import {
  applyPatchToBase,
  extractFirmwareInput,
  normalizePatchManifest,
  triggerFileDownload,
  type PatchManifest,
} from '../utils/patchEngine';

interface PatcherSectionProps {
  t: TranslationDictionary;
  lang: Locale;
  manifest: PatchManifest | null;
  manifestSource: 'auto' | 'manual' | 'studio' | null;
  onManifestLoaded: (manifest: PatchManifest, source: 'manual' | 'studio') => void;
  onOpenEasterEgg: () => void;
}

type StepStatus = 'idle' | 'active' | 'done' | 'error';

interface PatchResult {
  patchedBytes: Uint8Array;
  romFileName: string;
  baseSha256: string;
  outputSha256: string;
  checksum32LE: string;
  matchesPublishedHash: boolean;
  sourceName: string;
  fromZip: boolean;
}

function renderWithFirmwareNameHighlight(text: string): React.ReactNode {
  const token = 'X1600FW.BIN';
  if (!text.includes(token)) return text;
  const parts = text.split(token);
  return parts.map((part, idx) => (
    <React.Fragment key={idx}>
      {part}
      {idx < parts.length - 1 && (
        <strong className="font-mono font-extrabold text-rose-400 text-base sm:text-lg tracking-wide mx-0.5 align-baseline">
          {token}
        </strong>
      )}
    </React.Fragment>
  ));
}

export function PatcherSection({
  t,
  lang,
  manifest,
  manifestSource,
  onManifestLoaded,
  onOpenEasterEgg,
}: PatcherSectionProps) {
  const { patcher, versions } = t;
  const guide = FLASH_GUIDE_TRANSLATIONS[lang];
  const [selectedVariant, setSelectedVariant] = useState<VariantKey>('B');
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<PatchResult | null>(null);
  const [stepStates, setStepStates] = useState<Record<string, StepStatus>>({
    read: 'idle',
    unzip: 'idle',
    verifyBase: 'idle',
    applyDiff: 'idle',
    verifyOutput: 'idle',
  });

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const manifestInputRef = useRef<HTMLInputElement | null>(null);

  const availableVariants: VariantKey[] = ['A', 'B', 'C'];

  const resetPatcher = () => {
    setResult(null);
    setErrorMsg(null);
    setStepStates({
      read: 'idle',
      unzip: 'idle',
      verifyBase: 'idle',
      applyDiff: 'idle',
      verifyOutput: 'idle',
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleManualManifestLoad = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const normalized = normalizePatchManifest(parsed);
      if (!normalized) {
        setErrorMsg(patcher.errors.generic);
        return;
      }
      onManifestLoaded(normalized, 'manual');
      setErrorMsg(null);
    } catch {
      setErrorMsg(patcher.errors.generic);
    } finally {
      if (manifestInputRef.current) manifestInputRef.current.value = '';
    }
  };

  const processInputFile = async (file: File) => {
    setErrorMsg(null);
    setResult(null);

    if (!manifest || !manifest.variants[selectedVariant]) {
      setErrorMsg(patcher.errors.noPatchData);
      return;
    }

    setIsProcessing(true);
    setStepStates({
      read: 'active',
      unzip: 'idle',
      verifyBase: 'idle',
      applyDiff: 'idle',
      verifyOutput: 'idle',
    });

    try {
      await new Promise((r) => setTimeout(r, 40));
      setStepStates((prev) => ({ ...prev, read: 'done', unzip: 'active' }));

      const extracted = await extractFirmwareInput(file);
      setStepStates((prev) => ({ ...prev, unzip: 'done', verifyBase: 'active' }));

      await new Promise((r) => setTimeout(r, 40));
      setStepStates((prev) => ({ ...prev, verifyBase: 'done', applyDiff: 'active' }));

      const applied = await applyPatchToBase(extracted.bytes, manifest, selectedVariant);
      setStepStates((prev) => ({ ...prev, applyDiff: 'done', verifyOutput: 'done' }));

      setResult({
        patchedBytes: applied.patchedBytes,
        romFileName: applied.romFileName,
        baseSha256: applied.baseSha256,
        outputSha256: applied.outputSha256,
        checksum32LE: applied.checksum32LE,
        matchesPublishedHash: applied.matchesPublishedHash,
        sourceName: extracted.fileName,
        fromZip: extracted.fromZip,
      });
    } catch (err) {
      const code = err instanceof Error ? err.message : '';
      let localized = patcher.errors.generic;
      if (code === 'ZIP_NO_BIN') localized = patcher.errors.zipNoBin;
      else if (code === 'BASE_MISMATCH') localized = patcher.errors.baseMismatch;
      else if (code === 'SIZE_MISMATCH') localized = patcher.errors.sizeMismatch;
      else if (code === 'OUTPUT_MISMATCH') localized = patcher.errors.outputMismatch;
      else if (code) localized = `${patcher.errors.generic} (${code})`;

      setErrorMsg(localized);
      setStepStates((prev) => {
        const next = { ...prev };
        for (const key of Object.keys(next)) {
          if (next[key] === 'active') next[key] = 'error';
        }
        return next;
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processInputFile(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processInputFile(file);
    }
  };

  const handleDownloadPatched = () => {
    if (!result) return;
    const copy = new Uint8Array(result.patchedBytes.byteLength);
    copy.set(result.patchedBytes);
    const blob = new Blob([copy.buffer], { type: 'application/octet-stream' });
    triggerFileDownload(blob, result.romFileName);
  };

  const selectedSpec = VARIANT_SPECS[selectedVariant];

  return (
    <section id="patcher" className="scroll-mt-24 py-16 md:py-20 border-t border-slate-800/80">
      <div className="max-w-6xl mx-auto px-6 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-mono tracking-wider uppercase text-cyan-400">
              02 · Local Browser Patcher
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
              {patcher.sectionTitle}
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">{patcher.sectionSubtitle}</p>
          </div>
          <div className="text-xs text-slate-400 font-mono flex items-center gap-2 shrink-0">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>100% Client-Side · Zero Upload</span>
          </div>
        </div>

        {/* Patch Manifest Readiness Strip */}
        <div
          className={`rounded-xl border px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            manifest
              ? 'border-emerald-500/35 bg-emerald-950/15'
              : 'border-amber-500/35 bg-amber-950/15'
          }`}
        >
          <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
            {manifest ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
            ) : (
              <FileJson className="w-5 h-5 text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
            )}
            <div className="space-y-0.5 min-w-0 flex-1">
              <p
                className={`text-sm font-semibold break-words ${
                  manifest ? 'text-emerald-200' : 'text-amber-200'
                }`}
              >
                {manifest ? patcher.patchStatusReady : patcher.patchStatusMissing}
                {manifestSource === 'studio' ? ' (Live Studio)' : ''}
              </p>
              <p className="text-xs text-slate-400 break-words">
                {manifest
                  ? `Base SHA-256: ${manifest.baseRom.sha256.slice(0, 16)}… · Variants: ${Object.keys(manifest.variants).join(' / ')}`
                  : patcher.patchOpenStudioHint}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <input
              ref={manifestInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleManualManifestLoad}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => manifestInputRef.current?.click()}
              className="px-3.5 py-2 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-200 transition-colors whitespace-nowrap cursor-pointer"
            >
              {patcher.patchLoadManualBtn}
            </button>
            {!manifest && (
              <button
                type="button"
                onClick={onOpenEasterEgg}
                className="px-3.5 py-2 rounded-lg border border-blue-500/40 bg-blue-600/20 hover:bg-blue-600/30 text-xs font-semibold text-blue-200 transition-colors whitespace-nowrap cursor-pointer"
              >
                2-File Diff Builder
              </button>
            )}
          </div>
        </div>

        {/* 3-Step Patcher Workflow */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Step 1 & Step 2 */}
          <div className="lg:col-span-5 space-y-6">
            {/* Step 1: Official Download Link */}
            <div className="rounded-xl border border-slate-800 bg-[#0F1624] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold tracking-wider text-blue-400">
                  {patcher.step1Label}
                </span>
                <FileArchive className="w-4 h-4 text-slate-400" />
              </div>
              <h3 className="text-lg font-bold text-white">{patcher.step1Title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{patcher.step1Desc}</p>
              <div className="flex flex-col gap-2.5 pt-1">
                <a
                  href={OFFICIAL_DENON_DOWNLOADS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors text-center break-words"
                >
                  <span className="break-words">{patcher.step1Btn}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
                <a
                  href={WHATMEANSGITHUB_X1600_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-xs text-cyan-300/90 hover:text-cyan-200 transition-colors py-1 text-center break-words"
                >
                  <span className="break-words">{patcher.step1RefLink}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </div>

            {/* Step 2: Select Variant A / B / C */}
            <div className="rounded-xl border border-slate-800 bg-[#0F1624] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold tracking-wider text-blue-400">
                  {patcher.step2Label}
                </span>
                <Cpu className="w-4 h-4 text-slate-400" />
              </div>
              <h3 className="text-lg font-bold text-white">{patcher.step2Title}</h3>

              <div className="space-y-2.5">
                {availableVariants.map((key) => {
                  const isSelected = selectedVariant === key;
                  const meta = versions.variants[key];
                  const hasPatch = Boolean(manifest?.variants[key]);
                  const activeRing =
                    key === 'A'
                      ? 'border-rose-500/70 bg-rose-950/25'
                      : key === 'B'
                      ? 'border-cyan-400/70 bg-cyan-950/25'
                      : 'border-amber-400/70 bg-amber-950/25';

                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setSelectedVariant(key);
                        setResult(null);
                        setErrorMsg(null);
                      }}
                      className={`w-full text-left rounded-lg border p-4 transition-colors cursor-pointer ${
                        isSelected
                          ? activeRing
                          : 'border-slate-800 bg-[#0B111C] hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-bold text-sm text-white">
                          {meta.title}
                        </span>
                        <span className="text-xs font-mono text-slate-400">
                          {hasPatch ? 'READY' : VARIANT_SPECS[key].code}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1">{meta.shortTag}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Step 3 Dropzone + Live Pipeline + Verified Download */}
          <div className="lg:col-span-7 rounded-xl border border-blue-500/30 bg-[#0F1624] p-6 md:p-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-1">
                <span className="text-xs font-mono font-bold tracking-wider text-cyan-400">
                  {patcher.step3Label}
                </span>
                <h3 className="text-xl font-bold text-white">{patcher.step3Title}</h3>
              </div>
              <div className="font-mono text-xs text-cyan-300 bg-[#07101C] border border-cyan-500/30 rounded-md px-3 py-1.5">
                {selectedSpec.oledDisplay}
              </div>
            </div>

            {/* Drag & Drop Area */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => !isProcessing && fileInputRef.current?.click()}
              className={`rounded-xl border-2 border-dashed p-8 md:p-10 text-center transition-colors cursor-pointer ${
                isDragging
                  ? 'border-cyan-400 bg-cyan-950/25'
                  : 'border-blue-500/35 bg-[#090F1A] hover:border-blue-400/70 hover:bg-[#0B1322]'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".zip,.bin,.BIN,.ZIP"
                onChange={handleFileChange}
                className="hidden"
              />
              <div className="mx-auto w-14 h-14 rounded-2xl bg-blue-600/15 border border-blue-500/35 flex items-center justify-center text-blue-300 mb-4">
                {isProcessing ? (
                  <Loader2 className="w-7 h-7 animate-spin text-cyan-300" />
                ) : (
                  <Upload className="w-7 h-7" />
                )}
              </div>
              <p className="text-base font-semibold text-white">{patcher.dropHint}</p>
              <p className="text-xs text-slate-400 mt-2 max-w-md mx-auto leading-relaxed">
                {patcher.dropSubhint}
              </p>
              <div className="mt-5">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors">
                  {patcher.selectFileBtn}
                </span>
              </div>
            </div>

            {/* Pipeline Step Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 text-xs">
              {(
                [
                  ['read', patcher.steps.read],
                  ['unzip', patcher.steps.unzip],
                  ['verifyBase', patcher.steps.verifyBase],
                  ['applyDiff', patcher.steps.applyDiff],
                  ['verifyOutput', patcher.steps.verifyOutput],
                ] as const
              ).map(([key, label]) => {
                const st = stepStates[key];
                const tone =
                  st === 'done'
                    ? 'border-emerald-500/40 bg-emerald-950/20 text-emerald-200'
                    : st === 'active'
                    ? 'border-cyan-400/50 bg-cyan-950/20 text-cyan-200'
                    : st === 'error'
                    ? 'border-rose-500/50 bg-rose-950/25 text-rose-200'
                    : 'border-slate-800 bg-[#0A101B] text-slate-500';
                return (
                  <div key={key} className={`rounded-lg border px-3 py-2.5 font-medium ${tone}`}>
                    {label}
                  </div>
                );
              })}
            </div>

            {/* Error Display */}
            {errorMsg && (
              <div className="rounded-xl border border-rose-500/45 bg-rose-950/25 p-4 flex items-start gap-3 text-sm text-rose-200">
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <div className="space-y-1 min-w-0 flex-1">
                  <p className="leading-relaxed break-words">{errorMsg}</p>
                </div>
              </div>
            )}

            {/* Verified Result Card */}
            {result && (
              <div className="rounded-xl border border-emerald-500/45 bg-emerald-950/20 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                    <h4 className="text-lg font-bold text-emerald-200">{patcher.resultReadyTitle}</h4>
                  </div>
                  <span className="text-xs font-mono text-emerald-300">
                    {result.matchesPublishedHash
                      ? patcher.resultMatched
                      : patcher.resultCustomMatch}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 text-xs font-mono bg-[#071019] border border-emerald-500/25 rounded-lg p-4">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <span className="text-slate-400">{patcher.resultFileName}</span>
                    <span className="text-white font-semibold break-all">{result.romFileName}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <span className="text-slate-400">{patcher.resultChecksum}</span>
                    <span className="text-cyan-300 tabular-nums">{result.checksum32LE}</span>
                  </div>
                  <div className="flex flex-col gap-1 pt-1 border-t border-slate-800/80">
                    <span className="text-slate-400">{patcher.resultSha256}</span>
                    <span className="text-emerald-300 break-all">{result.outputSha256}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleDownloadPatched}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>{patcher.resultDownloadBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={resetPatcher}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-700 hover:bg-slate-800 text-slate-300 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{patcher.resetBtn}</span>
                  </button>
                </div>

                {/* Shown ONLY after patching succeeds: Rename to X1600FW.BIN & Jump to Guide */}
                <a
                  href="#flash-guide"
                  className="block rounded-lg border border-rose-500/45 bg-rose-950/25 hover:bg-rose-950/40 px-4 py-3.5 transition-colors group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-white leading-relaxed break-words">
                      {renderWithFirmwareNameHighlight(guide.postPatchRenameLinkText)}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-rose-300 group-hover:text-rose-200 shrink-0">
                      <span>{guide.postPatchRenameJumpHint}</span>
                      <ArrowDown className="w-3.5 h-3.5 shrink-0" />
                    </span>
                  </div>
                </a>
              </div>
            )}

            <p className="text-xs text-slate-400 leading-relaxed">{patcher.noRomNotice}</p>
          </div>
        </div>

        {/* Denon Updater Flashing Guide, Mac Setup & Troubleshooting (Attributed to whatmeansgithub) */}
        <div
          id="flash-guide"
          className="scroll-mt-24 rounded-2xl border border-blue-500/35 bg-[#0C1423] p-6 md:p-8 space-y-7"
        >
          {/* Pre-Flash Brick Warning + Resilient Bootloader & Clean Media Prep (Above Flash Title) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pb-6 border-b border-slate-800/90">
            {/* Risk & Disclaimer Card */}
            <div className="lg:col-span-7 rounded-xl border border-rose-500/45 bg-rose-950/20 p-5 space-y-3 min-w-0">
              <div className="flex items-start gap-2.5 text-rose-300">
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-rose-400" />
                <h4 className="text-base sm:text-lg font-bold text-rose-100 leading-snug break-words">
                  {guide.preFlashWarningTitle}
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-rose-100/90 leading-relaxed break-words">
                {guide.preFlashDisclaimer}
              </p>
              <ul className="space-y-2 pt-1 text-xs sm:text-sm text-slate-200 leading-relaxed">
                {guide.preFlashRiskBullets.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 min-w-0">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0" />
                    <span className="min-w-0 flex-1 break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bootloader Resilience + Official Backup + Clean Media Prep Card */}
            <div className="lg:col-span-5 rounded-xl border border-emerald-500/35 bg-emerald-950/15 p-5 space-y-3.5 min-w-0">
              <div className="flex items-center gap-2 text-emerald-300">
                <ShieldCheck className="w-5 h-5 shrink-0 text-emerald-400" />
                <h4 className="text-base font-bold text-emerald-100 break-words">
                  {guide.preFlashPrepTitle}
                </h4>
              </div>

              <div className="space-y-1.5 rounded-lg border border-emerald-500/25 bg-[#07131A] p-3.5">
                <p className="text-xs sm:text-sm font-bold text-emerald-200 break-words">
                  {guide.preFlashBootloaderTitle}
                </p>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed break-words">
                  {renderWithFirmwareNameHighlight(guide.preFlashBootloaderBody)}
                </p>
              </div>

              <div className="space-y-1.5 rounded-lg border border-cyan-500/25 bg-[#07111C] p-3.5">
                <p className="text-xs sm:text-sm font-bold text-cyan-200 break-words">
                  {guide.preFlashMediaTitle}
                </p>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed break-words">
                  {guide.preFlashMediaBody}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs">
              <HardDriveDownload className="w-4 h-4 shrink-0" />
              <span className="break-words">{guide.sectionKicker}</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-white break-words">
              {guide.sectionTitle}
            </h3>
            <p className="text-xs sm:text-sm text-blue-200/90 leading-relaxed max-w-4xl break-words">
              {guide.attributionNote}
            </p>
          </div>

          {/* Numbered Hardware Flashing Steps */}
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {guide.steps.map((stepText, idx) => (
              <li
                key={idx}
                className="rounded-xl border border-slate-800 bg-[#080E1A] p-4 sm:p-5 flex items-start gap-3.5 min-w-0"
              >
                <span className="shrink-0 w-7 h-7 rounded-lg bg-blue-600/25 border border-blue-500/40 font-mono text-xs font-bold text-cyan-300 flex items-center justify-center tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-sm text-slate-200 leading-relaxed min-w-0 flex-1 break-words">
                  {renderWithFirmwareNameHighlight(stepText)}
                </p>
              </li>
            ))}
          </ol>

          {/* Mac Setup + Troubleshooting Split */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Mac Setup */}
            <div className="rounded-xl border border-cyan-500/35 bg-[#081320] p-5 space-y-2.5 min-w-0">
              <div className="flex items-center gap-2 text-cyan-300">
                <Laptop className="w-4 h-4 shrink-0" />
                <h4 className="text-base font-bold text-white break-words">{guide.macSetupTitle}</h4>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed break-words">
                {guide.macSetupBody}
              </p>
            </div>

            {/* Troubleshooting & whatmeansgithub README Link */}
            <div className="rounded-xl border border-rose-500/40 bg-[#150D16] p-5 space-y-3.5 min-w-0">
              <div className="flex items-center gap-2 text-rose-300">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <h4 className="text-base font-bold text-rose-200 break-words">
                  {guide.troubleshootTitle}
                </h4>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed break-words">
                {renderWithFirmwareNameHighlight(guide.troubleshootBodyBeforeLink)}
              </p>
              <div className="pt-1 space-y-1.5">
                <a
                  href={WHATMEANSGITHUB_README_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-blue-400/45 bg-blue-600/20 hover:bg-blue-600/35 text-blue-100 text-xs sm:text-sm font-semibold transition-colors text-center break-words"
                >
                  <span className="break-words">{guide.readmeLinkLabel}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
                <p className="text-[11px] text-slate-400 break-words">{guide.readmeLinkSubnote}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

