import { useState } from 'react';
import { ExternalLink, Maximize2, Minimize2, Play } from 'lucide-react';
import type { Locale } from '../i18n/translations';

const YOUTUBE_VIDEO_ID = 'B2eDVR4zVyg';
const YOUTUBE_WATCH_URL = `https://youtu.be/${YOUTUBE_VIDEO_ID}`;
const YOUTUBE_EMBED_URL = `https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?rel=0`;

interface DemoVideoCopy {
  kicker: string;
  title: string;
  description: string;
  expandLabel: string;
  compactLabel: string;
  openYoutubeLabel: string;
}

const DEMO_VIDEO_COPY: Record<Locale, DemoVideoCopy> = {
  en: {
    kicker: 'LIVE HARDWARE DEMO · MINI PLAYER',
    title: 'Real DN-X1600 Play Demo',
    description: 'Watch and listen to the custom firmware running live on a real DN-X1600.',
    expandLabel: 'Expand',
    compactLabel: 'Mini view',
    openYoutubeLabel: 'Watch on YouTube',
  },
  ja: {
    kicker: '実機プレイ動画 · ミニ小窓',
    title: 'DN-X1600 実機プレイデモ',
    description: 'カスタムファームウェアを入れた実機 DN-X1600 の音と挙動を小窓でチェックできます。',
    expandLabel: '大きく見る',
    compactLabel: '小窓に戻す',
    openYoutubeLabel: 'YouTube で開く',
  },
  es: {
    kicker: 'DEMO EN HARDWARE REAL · MINI VENTANA',
    title: 'Demo real en DN-X1600',
    description: 'Escucha y mira el firmware personalizado funcionando en vivo en una DN-X1600 real.',
    expandLabel: 'Ampliar',
    compactLabel: 'Mini vista',
    openYoutubeLabel: 'Ver en YouTube',
  },
  de: {
    kicker: 'ECHTE HARDWARE-DEMO · MINI-FENSTER',
    title: 'Echte DN-X1600 Play-Demo',
    description: 'Hör und sieh die Custom-Firmware live auf einem echten DN-X1600 im Einsatz.',
    expandLabel: 'Vergrößern',
    compactLabel: 'Mini-Ansicht',
    openYoutubeLabel: 'Auf YouTube öffnen',
  },
  fr: {
    kicker: 'DÉMO MATÉRIEL RÉEL · MINI FENÊTRE',
    title: 'Démo live sur DN-X1600',
    description: 'Écoutez et regardez le firmware personnalisé tourner en direct sur une vraie DN-X1600.',
    expandLabel: 'Agrandir',
    compactLabel: 'Vue mini',
    openYoutubeLabel: 'Voir sur YouTube',
  },
  zh: {
    kicker: '真机演奏演示 · 迷你小窗',
    title: 'DN-X1600 真机实拍演示',
    description: '直接在小窗中试听并观看刷入自制固件后的 DN-X1600 实机演奏效果。',
    expandLabel: '放大观看',
    compactLabel: '恢复小窗',
    openYoutubeLabel: '在 YouTube 打开',
  },
  ko: {
    kicker: '실기 플레이 데모 · 미니 창',
    title: '실제 DN-X1600 플레이 영상',
    description: '커스텀 펌웨어를 적용한 실제 DN-X1600의 사운드와 동작을 미니 창으로 확인해 보세요.',
    expandLabel: '크게 보기',
    compactLabel: '미니 창으로',
    openYoutubeLabel: 'YouTube에서 열기',
  },
};

interface DemoVideoMiniPlayerProps {
  lang: Locale;
}

export function DemoVideoMiniPlayer({ lang }: DemoVideoMiniPlayerProps) {
  const [expanded, setExpanded] = useState(false);
  const copy = DEMO_VIDEO_COPY[lang];

  return (
    <div className="rounded-xl border border-cyan-500/35 bg-[#0A1322] p-4 sm:p-5 transition-all">
      <div
        className={`flex flex-col gap-4 ${
          expanded ? 'items-stretch' : 'md:flex-row md:items-center md:gap-5'
        }`}
      >
        {/* 16:9 YouTube Mini-Window (expands cleanly on demand) */}
        <div
          className={`w-full overflow-hidden rounded-lg border border-blue-500/40 bg-black shadow-lg shadow-blue-950/40 shrink-0 ${
            expanded ? 'max-w-3xl mx-auto' : 'md:w-[300px] lg:w-[340px]'
          }`}
        >
          <div className="relative aspect-video w-full">
            <iframe
              src={YOUTUBE_EMBED_URL}
              title={copy.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>

        {/* Concise Description + Compact/Expand Toggle + YouTube Link */}
        <div
          className={`min-w-0 flex-1 flex flex-col justify-between gap-3 ${
            expanded ? 'sm:flex-row sm:items-center' : ''
          }`}
        >
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-cyan-300">
              <Play className="w-3.5 h-3.5 fill-cyan-300 text-cyan-300 shrink-0" />
              <span className="break-words">{copy.kicker}</span>
            </div>
            <h2 className="text-base sm:text-lg font-bold text-white break-words">{copy.title}</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed break-words">
              {copy.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-cyan-500/40 bg-cyan-950/30 hover:bg-cyan-950/55 text-cyan-200 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              {expanded ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{copy.compactLabel}</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{copy.expandLabel}</span>
                </>
              )}
            </button>
            <a
              href={YOUTUBE_WATCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>{copy.openYoutubeLabel}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
