import { useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  Download,
  FileCode2,
  Loader2,
  Sparkles,
  Terminal,
  Upload,
  X,
  Zap,
} from 'lucide-react';
import { VARIANT_SPECS, type VariantKey } from '../data/firmwareMeta';
import type { TranslationDictionary } from '../i18n/translations';
import {
  buildPatchVariant,
  computeSha256Hex,
  extractFirmwareInput,
  triggerFileDownload,
  type PatchManifest,
  type PatchVariantEntry,
} from '../utils/patchEngine';

interface DiffStudioEasterEggProps {
  t: TranslationDictionary;
  isOpen: boolean;
  onToggle: (open: boolean) => void;
  onHotLoadManifest: (manifest: PatchManifest) => void;
}

export function DiffStudioEasterEgg({
  t,
  isOpen,
  onToggle,
  onHotLoadManifest,
}: DiffStudioEasterEggProps) {
  const { easterEgg } = t;

  const [baseFile, setBaseFile] = useState<File | null>(null);
  const [variantFiles, setVariantFiles] = useState<Partial<Record<VariantKey, File>>>({});
  const [isBuilding, setIsBuilding] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [builtManifest, setBuiltManifest] = useState<PatchManifest | null>(null);
  const [hotLoaded, setHotLoaded] = useState(false);

  const handleVariantFile = (key: VariantKey, file: File | null) => {
    setVariantFiles((prev) => {
      const next = { ...prev };
      if (file) next[key] = file;
      else delete next[key];
      return next;
    });
    setHotLoaded(false);
  };

  const handleBuildManifest = async () => {
    setErrorMsg(null);
    setHotLoaded(false);

    if (!baseFile) {
      setErrorMsg('Please select the official vanilla base ROM first.');
      return;
    }

    const keys = (['A', 'B', 'C'] as VariantKey[]).filter((k) => Boolean(variantFiles[k]));
    if (keys.length === 0) {
      setErrorMsg('Please select at least one modded CFW .bin file (A, B, or C).');
      return;
    }

    setIsBuilding(true);
    try {
      const baseExtracted = await extractFirmwareInput(baseFile);
      const baseSha256 = await computeSha256Hex(baseExtracted.bytes);
      const variants: Partial<Record<VariantKey, PatchVariantEntry>> = {};

      for (const key of keys) {
        const modFile = variantFiles[key]!;
        const modExtracted = await extractFirmwareInput(modFile);
        variants[key] = await buildPatchVariant(key, baseExtracted.bytes, modExtracted.bytes);
      }

      const manifest: PatchManifest = {
        schemaVersion: 'dn-x1600-cfw-v3.1-chunked',
        generator: 'DN-X1600 CFW Service Mode Diff Studio',
        createdAt: new Date().toISOString(),
        baseRom: {
          size: baseExtracted.bytes.length,
          sha256: baseSha256,
          fileName: baseExtracted.fileName,
        },
        variants,
      };

      setBuiltManifest(manifest);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Diff generation failed.');
    } finally {
      setIsBuilding(false);
    }
  };

  const handleDownloadJson = () => {
    if (!builtManifest) return;
    const jsonText = JSON.stringify(builtManifest, null, 2);
    triggerFileDownload(
      new Blob([jsonText], { type: 'application/json;charset=utf-8' }),
      'patches_v31.json',
    );
  };

  const handleDownloadJs = () => {
    if (!builtManifest) return;
    const jsText = `// Auto-generated local file:// wrapper for DN-X1600 CFW v3.1\nwindow.__DNX1600_PATCHES_V31__ = ${JSON.stringify(
      builtManifest,
    )};\n`;
    triggerFileDownload(
      new Blob([jsText], { type: 'application/javascript;charset=utf-8' }),
      'patches_v31.js',
    );
  };

  const handleHotLoad = () => {
    if (!builtManifest) return;
    onHotLoadManifest(builtManifest);
    setHotLoaded(true);
  };

  if (!isOpen) {
    return (
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-4 border-t border-slate-800/60">
        <button
          type="button"
          onClick={() => onToggle(true)}
          className="group inline-flex items-center gap-2 font-mono text-[11px] text-slate-500 hover:text-cyan-300 transition-colors cursor-pointer"
        >
          <Terminal className="w-3.5 h-3.5 text-blue-500/70 group-hover:text-cyan-300 transition-colors" />
          <span>{easterEgg.triggerText}</span>
        </button>
        <span className="text-[11px] text-slate-600">{easterEgg.triggerHint}</span>
      </div>
    );
  }

  return (
    <div
      id="service-mode-studio"
      className="mt-8 rounded-2xl border border-cyan-400/45 bg-[#07101C] p-6 md:p-8 space-y-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs">
            <Sparkles className="w-4 h-4" />
            <span>EASTER EGG UNLOCKED · SERVICE MODE</span>
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-white">{easterEgg.title}</h3>
          <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">{easterEgg.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => onToggle(false)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 hover:border-slate-500 text-xs text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
          <span>{easterEgg.closeBtn}</span>
        </button>
      </div>

      {/* File Inputs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Base Vanilla ROM */}
        <div className="lg:col-span-5 rounded-xl border border-blue-500/35 bg-[#0B1424] p-5 space-y-3">
          <div className="flex items-center gap-2 text-blue-300 text-xs font-mono font-bold">
            <Cpu className="w-4 h-4" />
            <span>{easterEgg.stepBase}</span>
          </div>
          <p className="text-xs text-slate-400">{easterEgg.stepBaseHint}</p>
          <label className="block rounded-lg border border-dashed border-blue-500/40 bg-[#080E1A] hover:border-cyan-400/60 p-4 text-center cursor-pointer transition-colors">
            <input
              type="file"
              accept=".bin,.BIN,.zip,.ZIP"
              onChange={(e) => {
                setBaseFile(e.target.files?.[0] || null);
                setHotLoaded(false);
              }}
              className="hidden"
            />
            <Upload className="w-5 h-5 mx-auto text-blue-400 mb-1.5" />
            <span className="text-xs font-mono text-slate-200 block truncate">
              {baseFile ? baseFile.name : 'base_vanilla.bin / official.zip'}
            </span>
          </label>
        </div>

        {/* Modded Variant ROMs */}
        <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#0B1424] p-5 space-y-3">
          <div className="flex items-center gap-2 text-cyan-300 text-xs font-mono font-bold">
            <FileCode2 className="w-4 h-4" />
            <span>{easterEgg.stepVariants}</span>
          </div>
          <p className="text-xs text-slate-400">{easterEgg.stepVariantsHint}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {(['A', 'B', 'C'] as VariantKey[]).map((k) => {
              const f = variantFiles[k];
              const accent =
                k === 'A'
                  ? 'border-rose-500/40 text-rose-300'
                  : k === 'B'
                  ? 'border-cyan-400/40 text-cyan-300'
                  : 'border-amber-400/40 text-amber-300';
              return (
                <label
                  key={k}
                  className={`block rounded-lg border border-dashed ${accent} bg-[#080E1A] hover:bg-[#0D1628] p-3.5 text-center cursor-pointer transition-colors`}
                >
                  <input
                    type="file"
                    accept=".bin,.BIN"
                    onChange={(e) => handleVariantFile(k, e.target.files?.[0] || null)}
                    className="hidden"
                  />
                  <span className="font-mono text-xs font-bold block">v3.1{k}.</span>
                  <span className="text-[11px] font-mono text-slate-300 block truncate mt-1">
                    {f ? f.name : VARIANT_SPECS[k].romFileName.slice(0, 18) + '…'}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleBuildManifest}
          disabled={isBuilding}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 text-sm font-bold transition-colors cursor-pointer"
        >
          {isBuilding ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Zap className="w-4 h-4" />
          )}
          <span>{isBuilding ? easterEgg.generatingBtn : easterEgg.generateBtn}</span>
        </button>

        {errorMsg && <span className="text-xs text-rose-300 font-medium">{errorMsg}</span>}
      </div>

      {/* Diff Output Summary & Exports */}
      {builtManifest && (
        <div className="rounded-xl border border-emerald-500/35 bg-[#08131E] p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-emerald-300">
              <CheckCircle2 className="w-5 h-5" />
              <h4 className="text-base font-bold text-white">{easterEgg.summaryTitle}</h4>
            </div>
            <span className="font-mono text-xs text-slate-400 tabular-nums">
              {builtManifest.baseRom.size.toLocaleString()} bytes
            </span>
          </div>

          <div className="text-xs font-mono bg-[#050C14] border border-slate-800 rounded-lg px-4 py-2.5">
            <span className="text-slate-500 block">{easterEgg.baseHashLabel}</span>
            <span className="text-cyan-300 break-all">{builtManifest.baseRom.sha256}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {(Object.values(builtManifest.variants) as PatchVariantEntry[]).map((entry) => (
              <div
                key={entry.variant}
                className="rounded-lg border border-slate-800 bg-[#0B1424] p-4 space-y-2 text-xs font-mono"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">v3.1{entry.variant}.</span>
                  <span className="text-emerald-300">{entry.checksum32LE}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>{easterEgg.changedBytesLabel}</span>
                  <span className="text-cyan-200 tabular-nums">
                    {entry.changedBytes.toLocaleString()} B
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>{easterEgg.chunksLabel}</span>
                  <span className="text-slate-200 tabular-nums">{entry.chunks.length}</span>
                </div>
                <div className="pt-1 border-t border-slate-800/80 text-[11px] text-emerald-300/90 break-all">
                  {entry.expectedSha256}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleHotLoad}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{hotLoaded ? easterEgg.hotLoadedBadge : easterEgg.hotLoadBtn}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{easterEgg.downloadJsonBtn}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadJs}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-700 hover:bg-slate-800 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{easterEgg.downloadJsBtn}</span>
            </button>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">{easterEgg.deployGuide}</p>
        </div>
      )}
    </div>
  );
}
