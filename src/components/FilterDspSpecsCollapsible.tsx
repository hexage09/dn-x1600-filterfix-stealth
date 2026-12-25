import { useState } from 'react';
import { ChevronDown, ChevronRight, SlidersHorizontal } from 'lucide-react';
import type { Locale } from '../i18n/translations';

interface DspProfileRow {
  idx: number;
  name: string;
  dBase: string;
  dMax: string;
  gainL: string;
  gainR: string;
  swell: string;
  drive: string;
  resoScale: string;
  flags: string;
  noteJa?: string;
  noteEn?: string;
}

const NORMAL_PROFILES: DspProfileRow[] = [
  {
    idx: 0,
    name: 'XONE1',
    dBase: '-0.50',
    dMax: '0.174',
    gainL: '0.598',
    gainR: '0.625',
    swell: '0.195',
    drive: '0.70',
    resoScale: '0.96',
    flags: '0x0221',
    noteJa: '初期プリセット基準。クールで聴き疲れしない 14% スタガー',
    noteEn: 'Default reference preset. Cool, fatigue-free 14% stagger',
  },
  {
    idx: 1,
    name: 'XONE2',
    dBase: '-0.56',
    dMax: '0.144',
    gainL: '0.680',
    gainR: '0.680',
    swell: '0.240',
    drive: '1.08',
    resoScale: '1.00',
    flags: '0x0227',
    noteJa: '初心者の逃げ場にもなる柔らかいバランス＋適度な音圧',
    noteEn: 'Forgiving smooth balance with poised punch',
  },
  {
    idx: 2,
    name: 'PCDJ',
    dBase: '-0.64',
    dMax: '0.128',
    gainL: '0.700',
    gainR: '0.760',
    swell: '0.270',
    drive: '0.44',
    resoScale: '0.86',
    flags: '0x0125',
    noteJa: '端から端までシズル感のある濡れた高解像度カーブ',
    noteEn: 'Wet, high-resolution sizzle from end to end',
  },
  {
    idx: 3,
    name: 'DB4',
    dBase: '-0.56',
    dMax: '0.142',
    gainL: '0.660',
    gainR: '0.680',
    swell: '0.230',
    drive: '0.48',
    resoScale: '0.94',
    flags: '0x0123',
    noteJa: '発振マージンを確保した現代的・高精度アタック',
    noteEn: 'Modern precision attack with safe oscillation headroom',
  },
  {
    idx: 4,
    name: 'DJM-V',
    dBase: '-0.58',
    dMax: '0.140',
    gainL: '0.700',
    gainR: '0.740',
    swell: '0.260',
    drive: '0.62',
    resoScale: '0.94',
    flags: '0x0125',
    noteJa: 'ひねり始めから終わりまで無段階に変化するフェス仕様',
    noteEn: 'Stepless festival sweep from initial turn to full travel',
  },
  {
    idx: 5,
    name: 'TUBE',
    dBase: '-0.53',
    dMax: '0.160',
    gainL: '0.715',
    gainR: '0.685',
    swell: '0.245',
    drive: '0.48',
    resoScale: '0.98',
    flags: '0x0223',
    noteJa: '低域の角を丸めつつ上位倍音を立たせたリジッド管球感',
    noteEn: 'Rounded sub-bass edges with crisp upper-harmonic tube sheen',
  },
  {
    idx: 6,
    name: 'DF303',
    dBase: '-0.50',
    dMax: '0.175',
    gainL: '0.610',
    gainR: '0.590',
    swell: '0.170',
    drive: '0.62',
    resoScale: '1.00',
    flags: '0x0221',
    noteJa: 'うねるベースライン特化・耳に刺さらない理想バランス',
    noteEn: 'Rolling bassline focus without harsh ear fatigue',
  },
  {
    idx: 7,
    name: 'ECSTSY',
    dBase: '-0.46',
    dMax: '0.192',
    gainL: '0.640',
    gainR: '0.660',
    swell: '0.240',
    drive: '0.46',
    resoScale: '0.94',
    flags: '0x0346',
    noteJa: '高域の角を取って聴覚保護した華やかなキャラクター',
    noteEn: 'Lush character with smoothed top-end for hearing protection',
  },
  {
    idx: 8,
    name: 'ACID',
    dBase: '-0.60',
    dMax: '0.138',
    gainL: '0.590',
    gainR: '0.590',
    swell: '0.215',
    drive: '0.32',
    resoScale: '0.74',
    flags: '0x0121',
    noteJa: 'クールなリキッド感（ピーク暴れ抑制版）',
    noteEn: 'Cool liquid sweep with tamed resonance peaks',
  },
  {
    idx: 9,
    name: 'RAVE',
    dBase: '-0.54',
    dMax: '0.152',
    gainL: '0.680',
    gainR: '0.700',
    swell: '0.260',
    drive: '0.86',
    resoScale: '1.02',
    flags: '0x0205',
    noteJa: '太く安全上限ギリギリを攻めるレイヴ感',
    noteEn: 'Thick rave punch pushing cleanly up to the safe ceiling',
  },
  {
    idx: 10,
    name: 'SUBKIL',
    dBase: '-0.34',
    dMax: '0.258',
    gainL: '0.440',
    gainR: '0.430',
    swell: '0.120',
    drive: '0.40',
    resoScale: '0.96',
    flags: '0x0107',
    noteJa: '超低域をスパッと切る実用サブキル（12時半の痛み抑制）',
    noteEn: 'Practical sub-bass kill with 12:30 ear-bite suppression',
  },
  {
    idx: 11,
    name: 'SCREAM',
    dBase: '-0.60',
    dMax: '0.152',
    gainL: '0.635',
    gainR: '0.655',
    swell: '0.235',
    drive: '0.86',
    resoScale: '1.00',
    flags: '0x0142',
    noteJa: '攻撃的なスクリーム系高域アクセント',
    noteEn: 'Aggressive screaming top-end accent',
  },
];

const ISOLATOR_PROFILES: DspProfileRow[] = [
  { idx: 12, name: 'XONE1 i', dBase: '-0.22', dMax: '0.244', gainL: '0.660', gainR: '0.690', swell: '0.190', drive: '0.64', resoScale: '0.95', flags: '0x0221' },
  { idx: 13, name: 'XONE2 i', dBase: '-0.36', dMax: '0.188', gainL: '0.720', gainR: '0.740', swell: '0.220', drive: '0.78', resoScale: '1.00', flags: '0x0227' },
  { idx: 14, name: 'PCDJ i', dBase: '-0.36', dMax: '0.182', gainL: '0.740', gainR: '0.780', swell: '0.240', drive: '0.46', resoScale: '0.88', flags: '0x0125' },
  {
    idx: 15,
    name: 'DB4 i',
    dBase: '-0.30',
    dMax: '0.220',
    gainL: '0.720',
    gainR: '0.730',
    swell: '0.230',
    drive: '0.50',
    resoScale: '0.84',
    flags: '0x0205',
    noteJa: '7時→12時で早めに腰が入る設定',
    noteEn: 'Early low-mid body engagement from 7 to 12 o’clock',
  },
  { idx: 16, name: 'DJM-V i', dBase: '-0.34', dMax: '0.192', gainL: '0.720', gainR: '0.760', swell: '0.240', drive: '0.58', resoScale: '0.90', flags: '0x0125' },
  { idx: 17, name: 'TUBE i', dBase: '-0.30', dMax: '0.206', gainL: '0.655', gainR: '0.620', swell: '0.180', drive: '0.47', resoScale: '0.98', flags: '0x0223' },
  { idx: 18, name: 'DF303 i', dBase: '-0.32', dMax: '0.212', gainL: '0.630', gainR: '0.610', swell: '0.160', drive: '0.60', resoScale: '0.98', flags: '0x0221' },
  { idx: 19, name: 'ECSTSYi', dBase: '-0.20', dMax: '0.268', gainL: '0.620', gainR: '0.640', swell: '0.200', drive: '0.44', resoScale: '0.92', flags: '0x0346' },
  { idx: 20, name: 'ACID i', dBase: '-0.37', dMax: '0.194', gainL: '0.680', gainR: '0.680', swell: '0.215', drive: '0.40', resoScale: '0.82', flags: '0x0121' },
  { idx: 21, name: 'RAVE i', dBase: '-0.30', dMax: '0.204', gainL: '0.720', gainR: '0.740', swell: '0.240', drive: '0.70', resoScale: '0.96', flags: '0x0205' },
  { idx: 22, name: 'SUBKILi', dBase: '-0.20', dMax: '0.248', gainL: '0.600', gainR: '0.580', swell: '0.150', drive: '0.46', resoScale: '0.98', flags: '0x0107' },
  { idx: 23, name: 'SCREAMi', dBase: '-0.35', dMax: '0.204', gainL: '0.695', gainR: '0.715', swell: '0.225', drive: '0.78', resoScale: '0.98', flags: '0x0142' },
];

interface CollapsibleCopy {
  toggleTitle: string;
  toggleHint: string;
  stockDiffHeading: string;
  stockDiffBullets: string[];
  constantsHeading: string;
  tableHeading: string;
  normalTab: string;
  isolatorTab: string;
  isoSubtitle: string;
}

const COLLAPSIBLE_COPY: Record<Locale, CollapsibleCopy> = {
  en: {
    toggleTitle: 'Nerd Corner · Stock FW vs CFW Filter Internal DSP Values & 24-Mode Table (v3.4 Reference)',
    toggleHint: 'Optional deep-dive (collapsed by default)',
    stockDiffHeading: 'Structural & Gain Changes vs Official Stock FW',
    stockDiffBullets: [
      'Topology vs Stock: Replaces Denon’s 12 o’clock bypass (left LPF / right HPF split) with a unified XONE-style continuous sweep across all 24 modes (7 o’clock k <= 4 bypass → continuous clockwise sweep).',
      'Bank Gain Offset (Stock-relative): Normal V_NormBoost = -0.04500f · Isolator V_IsoBoost = -0.04250f · 12 o’clock mid-dip guard V_MidDGuard = 0.022f.',
      '7th-Order FPU Harmonic Overdrive (Build A / B only): OvC6 = 0.35f, OvC4 = -0.65f, OvC2 = 0.85f, OvAmt = 0.22f.',
      'Stagger Table: StagTbl = { 0.00, 0.08, 0.14, 0.24 }.',
    ],
    constantsHeading: 'Shared Curve & Ear-Protection Guard Constants',
    tableHeading: 'All 24 V_Profs Mode Definitions [d_base, d_max, gainL, gainR, swell, drive, reso_scale, flags]',
    normalTab: 'Normal (0–11)',
    isolatorTab: 'Isolator (12–23)',
    isoSubtitle: 'Washoku-style sustain — body stays alive until the very end of the sweep.',
  },
  ja: {
    toggleTitle: 'マニア向けおまけ：純正 FW からのフィルター変化値 ＆ 全24音色 V_Profs テーブル（v3.4 基準値）',
    toggleHint: 'クリックで開閉',
    stockDiffHeading: '全体基準（純正 FW との構造・ゲイン差）',
    stockDiffBullets: [
      '構造差（純正比）：純正の「12時バイパス・左右で LPF/HPF 分岐」を廃止し、全24モードを「左端 7時（19時 / k <= 4）バイパス → 右へ回すほど連続変化」の XONE 型へ統一。',
      'バンク全体ゲイン補正（純正比）：Normal V_NormBoost = -0.04500f ／ Isolator V_IsoBoost = -0.04250f ／ 12時中域ダンプ抑止 V_MidDGuard = 0.022f。',
      '7次多項式 FPU 倍音過駆動（Build A / B のみ ON）：OvC6 = 0.35f, OvC4 = -0.65f, OvC2 = 0.85f, OvAmt = 0.22f。',
      'スタガー配列：StagTbl = { 0.00, 0.08, 0.14, 0.24 }。',
    ],
    constantsHeading: '共通カーブ・聴覚保護ガード定数',
    tableHeading: '全 24 モード プロファイル（V_Profs 定義値）',
    normalTab: 'Normal（0〜11）',
    isolatorTab: 'Isolator（12〜23）',
    isoSubtitle: '和食的サステイン設計：終端手前まで音が枯れない余韻カーブ。',
  },
  es: {
    toggleTitle: 'Extra técnico · Cambios de filtro respecto al FW original y tabla de 24 modos (ref. v3.4)',
    toggleHint: 'Opcional (plegado)',
    stockDiffHeading: 'Diferencias estructurales y de ganancia frente al FW oficial',
    stockDiffBullets: [
      'Topología vs oficial: sustituye el bypass a las 12h (LPF/HPF) por barrido continuo estilo XONE en los 24 modos (bypass a las 7h k <= 4 → barrido continuo).',
      'Compensación de ganancia por banco (vs original): Normal V_NormBoost = -0.04500f · Isolator V_IsoBoost = -0.04250f · Protección de medios a las 12h V_MidDGuard = 0.022f.',
      'Saturación armónica FPU de 7.º orden (solo Build A / B): OvC6 = 0.35f, OvC4 = -0.65f, OvC2 = 0.85f, OvAmt = 0.22f.',
      'Tabla Stagger: StagTbl = { 0.00, 0.08, 0.14, 0.24 }.',
    ],
    constantsHeading: 'Constantes comunes de curva y protección auditiva',
    tableHeading: 'Definiciones V_Profs de los 24 modos',
    normalTab: 'Normal (0–11)',
    isolatorTab: 'Isolator (12–23)',
    isoSubtitle: 'Sustain estilo Washoku: mantiene cuerpo hasta el tramo final.',
  },
  de: {
    toggleTitle: 'Technik-Bonus · Filter-Delta zur Original-FW & 24-Modi-Tabelle (v3.4 Referenz)',
    toggleHint: 'Optional ausklappbar',
    stockDiffHeading: 'Struktur- & Pegelunterschiede zur Original-Firmware',
    stockDiffBullets: [
      'Topologie vs. Original: Ersetzt den 12-Uhr-Bypass (LPF/HPF) durch einen einheitlichen XONE-Sweep über alle 24 Modi (7-Uhr-Bypass k <= 4 → stufenloser Rechts-Sweep).',
      'Bank-Gain-Korrektur (vs. Original): Normal V_NormBoost = -0.04500f · Isolator V_IsoBoost = -0.04250f · 12-Uhr-Mitten-Guard V_MidDGuard = 0.022f.',
      '7.-Ordnung FPU-Oberton-Overdrive (nur Build A / B): OvC6 = 0.35f, OvC4 = -0.65f, OvC2 = 0.85f, OvAmt = 0.22f.',
      'Stagger-Array: StagTbl = { 0.00, 0.08, 0.14, 0.24 }.',
    ],
    constantsHeading: 'Gemeinsame Kurven- & Gehörschutz-Konstanten',
    tableHeading: 'Alle 24 V_Profs-Definitionen',
    normalTab: 'Normal (0–11)',
    isolatorTab: 'Isolator (12–23)',
    isoSubtitle: 'Washoku-Sustain: voller Körper bis kurz vor dem Anschlag.',
  },
  fr: {
    toggleTitle: 'Bonus technique · Écarts filtres vs FW officiel & table 24 modes (réf. v3.4)',
    toggleHint: 'Optionnel (replié)',
    stockDiffHeading: 'Différences structurelles et de gain par rapport au FW officiel',
    stockDiffBullets: [
      'Topologie vs origine : remplace le bypass à 12h (LPF/HPF) par un balayage continu façon XONE sur les 24 modes (bypass à 7h k <= 4 → balayage continu).',
      'Correction de gain par banque (vs origine) : Normal V_NormBoost = -0.04500f · Isolator V_IsoBoost = -0.04250f · Garde médium à 12h V_MidDGuard = 0.022f.',
      'Overdrive harmonique FPU 7e ordre (Build A / B uniquement) : OvC6 = 0.35f, OvC4 = -0.65f, OvC2 = 0.85f, OvAmt = 0.22f.',
      'Table Stagger : StagTbl = { 0.00, 0.08, 0.14, 0.24 }.',
    ],
    constantsHeading: 'Constantes communes de courbe et de protection auditive',
    tableHeading: 'Table complète des 24 profils V_Profs',
    normalTab: 'Normal (0–11)',
    isolatorTab: 'Isolator (12–23)',
    isoSubtitle: 'Sustain style Washoku : énergie maintenue jusqu’au bout de la course.',
  },
  zh: {
    toggleTitle: '发烧友彩蛋：相对原厂 FW 的滤波器内部变化值 & 全 24 音色 V_Profs 参数表（v3.4 基准）',
    toggleHint: '默认折叠，点击展开',
    stockDiffHeading: '整体基准（相对官方原厂 FW 的结构与增益差）',
    stockDiffBullets: [
      '结构变化（对比原厂）：取消原厂 12 点旁通（左右 LPF/HPF 分裂），全部 24 模式统一为 XONE 型「最左 7 点（k <= 4）旁通 → 顺时针连续扫频」。',
      '整组增益校正（对比原厂）：Normal V_NormBoost = -0.04500f · Isolator V_IsoBoost = -0.04250f · 12 点中频凹陷抑制 V_MidDGuard = 0.022f。',
      '7 次多项式 FPU 谐波过驱动（仅 Build A / B 开启）：OvC6 = 0.35f, OvC4 = -0.65f, OvC2 = 0.85f, OvAmt = 0.22f。',
      '错相表：StagTbl = { 0.00, 0.08, 0.14, 0.24 }。',
    ],
    constantsHeading: '共用曲线与护耳保护常数',
    tableHeading: '全部 24 模式 V_Profs 内部定义值',
    normalTab: 'Normal（0–11）',
    isolatorTab: 'Isolator（12–23）',
    isoSubtitle: '和食式余韵设计：直至行程末端前仍保持饱满不干瘪。',
  },
  ko: {
    toggleTitle: '매니아용 부록: 순정 FW 대비 필터 내부 변화값 & 24종 V_Profs 테이블 (v3.4 기준)',
    toggleHint: '기본 접힘 · 클릭하여 펼치기',
    stockDiffHeading: '순정 FW 대비 구조 및 게인 변화 기준',
    stockDiffBullets: [
      '순정 대비 구조 변화: 순정의 12시 바이패스(좌우 LPF/HPF 분기)를 폐지하고, 전 24모드를 좌측 끝 7시(k <= 4) 바이패스 → 시계 방향 연속 변화의 XONE 형으로 통일.',
      '뱅크 전체 게인 보정(순정 대비): Normal V_NormBoost = -0.04500f · Isolator V_IsoBoost = -0.04250f · 12시 중역 딥 억제 V_MidDGuard = 0.022f.',
      '7차 다항식 FPU 배음 오버드라이브(Build A / B 전용): OvC6 = 0.35f, OvC4 = -0.65f, OvC2 = 0.85f, OvAmt = 0.22f.',
      '스태거 배열: StagTbl = { 0.00, 0.08, 0.14, 0.24 }.',
    ],
    constantsHeading: '공통 커브 및 청각 보호 가드 상수',
    tableHeading: '전체 24모드 V_Profs 정의값',
    normalTab: 'Normal (0–11)',
    isolatorTab: 'Isolator (12–23)',
    isoSubtitle: '와쇼쿠 스타일 서스테인: 끝 구간까지 소리가 마르지 않는 여운 설계.',
  },
};

const SHARED_CONSTANTS_LINE =
  'RightDKick = 0.180f · RightGKick = -0.14f · RightFOpen = 0.16f · RightDHi = 0.195f · RightGHi = -0.162f · EarBellD = 0.280f · EarBellG = -0.315f · CrestTh = 1.16f · CrestD = 0.065f · CrestG = -0.18f · ImD = 0.038f · ImG = -0.022f · DryScale = 0.34f · DryBias = 0.76f · BlLTap = -0.24f · BlRTap = -0.32f · SeamL = 0.24f · SeamR = 0.19f · SubStart = 0.96f · FMin = 0.0015f · FMax = 1.40f';

interface FilterDspSpecsCollapsibleProps {
  lang: Locale;
}

export function FilterDspSpecsCollapsible({ lang }: FilterDspSpecsCollapsibleProps) {
  const [open, setOpen] = useState(false);
  const [bank, setBank] = useState<'normal' | 'isolator'>('normal');
  const copy = COLLAPSIBLE_COPY[lang];
  const rows = bank === 'normal' ? NORMAL_PROFILES : ISOLATOR_PROFILES;

  return (
    <div className="rounded-xl border border-slate-800/90 bg-[#0A101B] overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-slate-900/70 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {open ? (
            <ChevronDown className="w-4 h-4 text-cyan-400 shrink-0" />
          ) : (
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          )}
          <SlidersHorizontal className="w-3.5 h-3.5 text-blue-400 shrink-0" />
          <span className="font-mono text-xs font-semibold text-slate-200 break-words">
            {copy.toggleTitle}
          </span>
        </div>
        <span className="hidden sm:inline-block font-mono text-[11px] text-slate-500 shrink-0">
          {copy.toggleHint}
        </span>
      </button>

      {open && (
        <div className="border-t border-slate-800/90 px-4 sm:px-5 py-5 space-y-5 bg-[#070C15]">
          {/* Structural & Stock-Relative Gain Diff */}
          <div className="space-y-2.5">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-300">
              {copy.stockDiffHeading}
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-300 leading-relaxed">
              {copy.stockDiffBullets.map((line, i) => (
                <li key={i} className="flex items-start gap-2 min-w-0">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                  <span className="min-w-0 flex-1 break-words">{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Shared Constants Strip */}
          <div className="rounded-lg border border-slate-800 bg-[#0B1220] p-3.5 space-y-1.5">
            <p className="font-mono text-[11px] font-semibold text-slate-400">
              {copy.constantsHeading}
            </p>
            <p className="font-mono text-[11px] text-cyan-200/90 leading-relaxed break-words">
              {SHARED_CONSTANTS_LINE}
            </p>
          </div>

          {/* 24-Mode V_Profs Table */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5">
                <h4 className="font-mono text-xs font-bold text-white break-words">
                  {copy.tableHeading}
                </h4>
                {bank === 'isolator' && (
                  <p className="text-[11px] text-slate-400">{copy.isoSubtitle}</p>
                )}
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#0B1220] border border-slate-800">
                <button
                  type="button"
                  onClick={() => setBank('normal')}
                  className={`px-3 py-1 rounded-md font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                    bank === 'normal'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {copy.normalTab}
                </button>
                <button
                  type="button"
                  onClick={() => setBank('isolator')}
                  className={`px-3 py-1 rounded-md font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                    bank === 'isolator'
                      ? 'bg-cyan-500 text-slate-950'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {copy.isolatorTab}
                </button>
              </div>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-800 bg-[#0A111E]">
              <table className="w-full text-left border-collapse min-w-[740px] font-mono text-[11px] tabular-nums">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 bg-[#0D1627]">
                    <th className="py-2 px-3">#</th>
                    <th className="py-2 px-3">Mode</th>
                    <th className="py-2 px-2.5">d_base</th>
                    <th className="py-2 px-2.5">d_max</th>
                    <th className="py-2 px-2.5">gainL</th>
                    <th className="py-2 px-2.5">gainR</th>
                    <th className="py-2 px-2.5">swell</th>
                    <th className="py-2 px-2.5">drive</th>
                    <th className="py-2 px-2.5">reso</th>
                    <th className="py-2 px-2.5">flags</th>
                    <th className="py-2 px-3 font-sans">Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-slate-200">
                  {rows.map((r) => {
                    const note = lang === 'ja' ? r.noteJa : r.noteEn || r.noteJa;
                    return (
                      <tr key={r.idx} className="hover:bg-slate-800/35">
                        <td className="py-2 px-3 text-slate-500">{r.idx}</td>
                        <td className="py-2 px-3 font-bold text-cyan-300 whitespace-nowrap">
                          {r.name}
                        </td>
                        <td className="py-2 px-2.5">{r.dBase}</td>
                        <td className="py-2 px-2.5">{r.dMax}</td>
                        <td className="py-2 px-2.5">{r.gainL}</td>
                        <td className="py-2 px-2.5">{r.gainR}</td>
                        <td className="py-2 px-2.5">{r.swell}</td>
                        <td className="py-2 px-2.5 text-amber-200">{r.drive}</td>
                        <td className="py-2 px-2.5">{r.resoScale}</td>
                        <td className="py-2 px-2.5 text-blue-300">{r.flags}</td>
                        <td className="py-2 px-3 font-sans text-slate-300">
                          {note || '—'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
