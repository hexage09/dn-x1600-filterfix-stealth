import { Disc3, Sliders } from 'lucide-react';
import type { Locale, TranslationDictionary } from '../i18n/translations';
import { FilterDspSpecsCollapsible } from './FilterDspSpecsCollapsible';

interface StockHighlightItem {
  label: string;
  desc: string;
}

interface FilterHighlightsLocaleCopy {
  kicker: string;
  title: string;
  lead: string;
  items: StockHighlightItem[];
}

const STOCK_DIFF_HIGHLIGHTS: Record<Locale, FilterHighlightsLocaleCopy> = {
  en: {
    kicker: 'v3.4 · Stock FW vs CFW',
    title: 'Key Changes from Official Firmware',
    lead: 'Essential highlights distilled from the v3.4 filter baseline—leave the rest to your own ears.',
    items: [
      {
        label: '7 o’clock Bypass · Full-Travel Sweep',
        desc: 'Replaces Denon’s 12 o’clock split (L=LPF / R=HPF) with a unified XONE-style continuous sweep across all 24 modes.',
      },
      {
        label: 'Stock-Relative Gain & Ear Protection',
        desc: 'Calibrated gently relative to Stock FW with 12 o’clock mid-dip prevention, ear-safe upper contour, and transparent Anti-IM cushion.',
      },
      {
        label: 'S-Curve End Fade (Isolator 12 Modes)',
        desc: 'Keeps low-mid presence alive right up to 16:40, then glides cleanly to silence across the last 8 steps.',
      },
      {
        label: 'Selectable 7th-Order FPU Overdrive',
        desc: 'Subtle harmonic warmth on Build A / B, or bypassed on Build C for pure dry clarity.',
      },
    ],
  },
  ja: {
    kicker: 'v3.4 · 純正 FW との違い',
    title: '純正フィルターからの主な変更点',
    lead: '全体基準から大事なポイントだけを厳選しました。細かい音色の違いはぜひご自身の耳で。',
    items: [
      {
        label: '左端 7時バイパス・連続スイープ化',
        desc: '純正の「12時バイパス／左右で LPF・HPF 分岐」を廃止し、全24種を左端 7時から右へ連続変化する XONE 型へ統一。',
      },
      {
        label: '純正比ゲイン調整 ＆ 聴覚保護ガード',
        desc: '純正比で音圧を抑えつつ、12時の中域落ち込み抑止・高域の耳障り軽減・Anti-IM クッションで聴き疲れを防止。',
      },
      {
        label: '終端 S カーブ余韻（Isolator 12種）',
        desc: '16:40 まで余韻と芯をキープし、最後の 8ステップだけで滑らかに無音へ溶ける設計（i＋i 設定も可能）。',
      },
      {
        label: '7次 FPU 倍音過駆動の有無を選択可能',
        desc: '倍音の厚みを加える Build A / B と、過駆動オフでドライな抜け重視の Build C から好みに合わせて選べます。',
      },
    ],
  },
  es: {
    kicker: 'v3.4 · Frente al FW oficial',
    title: 'Cambios clave respecto al firmware original',
    lead: 'Solo lo esencial sobre la base de v3.4; descubre cada carácter con tus propios oídos.',
    items: [
      {
        label: 'Bypass a las 7h · Barrido continuo',
        desc: 'Sustituye la división LPF/HPF a las 12h por un barrido continuo tipo XONE en los 24 modos.',
      },
      {
        label: 'Ganancia relativa y protección auditiva',
        desc: 'Calibrado respecto al FW oficial con protección de medios a las 12h, contorno agudo suave y cojín Anti-IM.',
      },
      {
        label: 'Fundido final en curva S (Isolator)',
        desc: 'Conserva cuerpo hasta 16:40 y cae limpiamente al silencio en los últimos 8 pasos.',
      },
      {
        label: 'Overdrive FPU de 7.º orden opcional',
        desc: 'Activo en Build A / B para mayor carácter armónico, o desactivado en Build C para máxima claridad.',
      },
    ],
  },
  de: {
    kicker: 'v3.4 · Vergleich zur Original-FW',
    title: 'Wichtigste Änderungen gegenüber Original-FW',
    lead: 'Kompakter Überblick über die v3.4-Grundstruktur — den Rest am besten selbst erhören.',
    items: [
      {
        label: '7-Uhr-Bypass · Stufenloser Sweep',
        desc: 'Ersetzt den 12-Uhr-LPF/HPF-Split durch einen einheitlichen XONE-Sweep über alle 24 Modi.',
      },
      {
        label: 'Original-relativer Pegel & Gehörschutz',
        desc: 'Sanft relativ zur Original-FW abgestimmt — inkl. 12-Uhr-Mitten-Guard, Höhenschutz und Anti-IM-Puffer.',
      },
      {
        label: 'S-Kurven-Ausblendung (Isolator)',
        desc: 'Hält die Substanz bis 16:40 und blendet erst in den letzten 8 Schritten sauber in die Stille.',
      },
      {
        label: 'Wählbarer 7.-Ordnung FPU-Overdrive',
        desc: 'Aktiv in Build A / B für harmonische Dichte, deaktiviert in Build C für pure, trockene Transparenz.',
      },
    ],
  },
  fr: {
    kicker: 'v3.4 · Écarts vs FW officiel',
    title: 'Différences clés avec le firmware d’origine',
    lead: 'L’essentiel de la base v3.4 — laissez vos oreilles découvrir le caractère de chaque filtre.',
    items: [
      {
        label: 'Bypass à 7h · Balayage continu',
        desc: 'Remplace la séparation LPF/HPF à 12h par un balayage continu style XONE sur les 24 modes.',
      },
      {
        label: 'Gain relatif & protection auditive',
        desc: 'Calibré par rapport au FW officiel avec garde médium à 12h, douceur dans les aigus et coussin Anti-IM.',
      },
      {
        label: 'Fondu final courbe S (Isolator)',
        desc: 'Conserve la présence jusqu’à 16h40 puis s’efface proprement vers le silence sur les 8 derniers pas.',
      },
      {
        label: 'Overdrive FPU 7e ordre au choix',
        desc: 'Activé sur Build A / B pour la richesse harmonique, désactivé sur Build C pour une transparence sèche.',
      },
    ],
  },
  zh: {
    kicker: 'v3.4 · 对比原厂 FW 要点',
    title: '相对官方原厂滤波器的核心变化',
    lead: '从 v3.4 整体基准中精简提炼的关键差异，其余细微音色请交给双耳去感受。',
    items: [
      {
        label: '左端 7 点旁通 · 全程连续扫频',
        desc: '取消原厂 12 点 LPF/HPF 分裂，全部 24 种模式统一为左端 7 点起的 XONE 型连续扫频。',
      },
      {
        label: '原厂基准增益与护耳保护',
        desc: '以原厂 FW 为基准控制声压，结合 12 点中频防凹陷、高频护耳与透明 Anti-IM 缓冲，久听不累。',
      },
      {
        label: '末端 S 曲线余韵（Isolator 12种）',
        desc: '行程末端前不干瘪，仅在最后 16:40–17:00 的 8 步内平滑收至静音。',
      },
      {
        label: '可选 7 次 FPU 谐波过驱动',
        desc: 'Build A / B 开启谐波润色，Build C 关闭以呈现干爽直接的原始解析感。',
      },
    ],
  },
  ko: {
    kicker: 'v3.4 · 순정 FW 대비 핵심 변화',
    title: '순정 필터와의 주요 차이점',
    lead: 'v3.4 전체 기준에서 꼭 알아두면 좋은 핵심만 추렸습니다. 세부 음색은 직접 귀로 즐겨보세요.',
    items: [
      {
        label: '7시 바이패스 · 전 구간 연속 스윕',
        desc: '순정의 12시 LPF/HPF 분기를 없애고, 전 24종을 좌측 끝 7시에서 시계 방향으로 연속 변화하는 XONE 형으로 통일.',
      },
      {
        label: '순정 대비 게인 보정 & 청각 보호',
        desc: '순정 FW 기준으로 음압을 정돈하고 12시 중역 딥 방지·고역 보호·투명 Anti-IM 쿠션으로 귀 피로를 줄였습니다.',
      },
      {
        label: '말단 S커브 페이드 (Isolator 12종)',
        desc: '16:40까지 소리가 마르지 않도록 유지하고 마지막 8스텝에서만 매끄럽게 무음으로 전환됩니다.',
      },
      {
        label: '7차 FPU 배음 오버드라이브 선택',
        desc: '배음 윤기를 더하는 Build A / B와, 오버드라이브 없이 드라이한 투명함을 살린 Build C 중 선택 가능.',
      },
    ],
  },
};

interface FilterShowcaseSectionProps {
  t: TranslationDictionary;
  lang: Locale;
}

export function FilterShowcaseSection({ t, lang }: FilterShowcaseSectionProps) {
  const { filters } = t;
  const highlights = STOCK_DIFF_HIGHLIGHTS[lang];

  return (
    <section id="filters" className="scroll-mt-24 py-16 md:py-20 border-t border-slate-800/80">
      <div className="max-w-6xl mx-auto px-6 space-y-6">
        {/* Clean 2-Column Split: Author's 8-Bit Spirit + Concise Stock-vs-CFW Baseline Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Author's Comment (8-Bit Manual Philosophy + Favorites) */}
          <div className="lg:col-span-5 rounded-xl border border-blue-500/35 bg-[#0C1526] p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-blue-300">
                <Disc3 className="w-4 h-4 shrink-0" />
                <span className="text-xs font-mono uppercase tracking-wider">8-Bit Manual Spirit</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                {filters.spiritTitle}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">{filters.spiritBody}</p>
            </div>
            <div className="rounded-lg border border-amber-400/30 bg-[#141310] px-4 py-3 space-y-1">
              <p className="text-xs font-mono text-amber-300">{filters.favoriteTag}</p>
              <p className="text-sm font-semibold text-white">ACID · ACID i · TUBE · TUBE i</p>
            </div>
          </div>

          {/* Curated Stock FW vs v3.4 Key Takeaways (Minimal & Scannable) */}
          <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#0F1624] p-6 space-y-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-cyan-300">
                <Sliders className="w-4 h-4 shrink-0" />
                <span className="text-xs font-mono uppercase tracking-wider">{highlights.kicker}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">{highlights.title}</h3>
              <p className="text-xs sm:text-sm text-slate-400">{highlights.lead}</p>
            </div>

            <dl className="divide-y divide-slate-800/80">
              {highlights.items.map((item) => (
                <div key={item.label} className="py-3 first:pt-1 last:pb-0 space-y-1">
                  <dt className="text-sm font-semibold text-cyan-200">{item.label}</dt>
                  <dd className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Compact Collapsible Stock-vs-CFW Filter DSP Table (collapsed by default) */}
        <FilterDspSpecsCollapsible lang={lang} />
      </div>
    </section>
  );
}
