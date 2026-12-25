import type { VariantKey } from '../data/firmwareMeta';

export type Locale = 'en' | 'ja' | 'es' | 'de' | 'fr' | 'zh' | 'ko';

export const SUPPORTED_LOCALES: { code: Locale; nativeLabel: string; shortCode: string }[] = [
  { code: 'en', nativeLabel: 'English', shortCode: 'EN' },
  { code: 'ja', nativeLabel: '日本語', shortCode: 'JA' },
  { code: 'es', nativeLabel: 'Español', shortCode: 'ES' },
  { code: 'de', nativeLabel: 'Deutsch', shortCode: 'DE' },
  { code: 'fr', nativeLabel: 'Français', shortCode: 'FR' },
  { code: 'zh', nativeLabel: '中文', shortCode: 'ZH' },
  { code: 'ko', nativeLabel: '한국어', shortCode: 'KO' },
];

export interface TranslationDictionary {
  meta: {
    langName: string;
    dateLocale: string;
  };
  nav: {
    brand: string;
    safety: string;
    patcher: string;
    filters: string;
    versions: string;
    board: string;
  };
  hero: {
    vfdLine1: string;
    vfdLine2: string;
    headline: string;
    subline: string;
    aiDisclosureTitle: string;
    aiDisclosureBody: string;
    tributeLead: string;
    tributeBody: string;
    primaryCta: string;
    secondaryCta: string;
    stats: {
      filtersLabel: string;
      filtersValue: string;
      buildsLabel: string;
      buildsValue: string;
      statusLabel: string;
      statusValue: string;
      usbLabel: string;
      usbValue: string;
    };
  };
  safety: {
    sectionTitle: string;
    sectionSubtitle: string;
    bannerHeadline: string;
    bannerBody: string;
    cards: {
      hearing: {
        label: string;
        title: string;
        points: string[];
      };
      prototype: {
        label: string;
        title: string;
        points: string[];
      };
      headphone: {
        label: string;
        title: string;
        pathLabel: string;
        pathValue: string;
        points: string[];
      };
      efxQuirks: {
        label: string;
        title: string;
        points: string[];
      };
    };
    macCreditTitle: string;
    macCreditBody: string;
    macCreditLink: string;
  };
  patcher: {
    sectionTitle: string;
    sectionSubtitle: string;
    noRomNotice: string;
    step1Label: string;
    step1Title: string;
    step1Desc: string;
    step1Btn: string;
    step1RefLink: string;
    step2Label: string;
    step2Title: string;
    step3Label: string;
    step3Title: string;
    dropHint: string;
    dropSubhint: string;
    selectFileBtn: string;
    patchStatusReady: string;
    patchStatusMissing: string;
    patchLoadManualBtn: string;
    patchOpenStudioHint: string;
    steps: {
      read: string;
      unzip: string;
      verifyBase: string;
      applyDiff: string;
      verifyOutput: string;
    };
    resultReadyTitle: string;
    resultDownloadBtn: string;
    resultFileName: string;
    resultSha256: string;
    resultChecksum: string;
    resultMatched: string;
    resultCustomMatch: string;
    resetBtn: string;
    errors: {
      noPatchData: string;
      zipNoBin: string;
      baseMismatch: string;
      sizeMismatch: string;
      outputMismatch: string;
      generic: string;
    };
  };
  filters: {
    sectionTitle: string;
    sectionSubtitle: string;
    menuPathLabel: string;
    menuPathValue: string;
    normalTab: string;
    isolatorTab: string;
    normalSummary: string;
    isolatorSummary: string;
    favoriteTag: string;
    favoriteNote: string;
    spiritTitle: string;
    spiritBody: string;
    tuningTitle: string;
    tuningLead: string;
    tuningItems: {
      id: string;
      name: string;
      desc: string;
    }[];
  };
  versions: {
    sectionTitle: string;
    sectionSubtitle: string;
    commonTitle: string;
    commonFeatures: string[];
    commonLevels: string;
    tableHeaders: {
      variant: string;
      summary: string;
      fpu: string;
      efx: string;
      caution: string;
    };
    variants: Record<
      VariantKey,
      {
        title: string;
        shortTag: string;
        summary: string;
        configLine: string;
        fpuLabel: string;
        efxLabel: string;
        cautionLabel: string;
      }
    >;
    copyHash: string;
    copiedHash: string;
    noteB: string;
    noteC: string;
    noteAll: string;
  };
  board: {
    sectionTitle: string;
    sectionSubtitle: string;
    statsTotal: string;
    statsAvg: string;
    statsSafe: string;
    formTitle: string;
    identityModeLabel: string;
    anonOption: string;
    namedOption: string;
    handlePlaceholder: string;
    googleFillBtn: string;
    googleSignedInAs: string;
    googleSignOutBtn: string;
    versionLabel: string;
    ratingLabel: string;
    safetyLabel: string;
    safetyOptions: {
      safe: string;
      minor_issue: string;
      danger_crash: string;
    };
    filterLabel: string;
    filterNone: string;
    platformLabel: string;
    commentLabel: string;
    commentPlaceholder: string;
    emojiHint: string;
    submitBtn: string;
    submittingBtn: string;
    submitSuccess: string;
    submitError: string;
    filterAllVersions: string;
    filterAllSafety: string;
    emptyList: string;
    loadingList: string;
    deleteBtn: string;
    anonymousBadge: string;
    verifiedBadge: string;
  };
  easterEgg: {
    triggerText: string;
    triggerHint: string;
    closeBtn: string;
    title: string;
    subtitle: string;
    stepBase: string;
    stepBaseHint: string;
    stepVariants: string;
    stepVariantsHint: string;
    generateBtn: string;
    generatingBtn: string;
    downloadJsonBtn: string;
    downloadJsBtn: string;
    hotLoadBtn: string;
    hotLoadedBadge: string;
    summaryTitle: string;
    changedBytesLabel: string;
    chunksLabel: string;
    checksumLabel: string;
    baseHashLabel: string;
    deployGuide: string;
  };
  footer: {
    respectLine: string;
    disclaimerLine: string;
    closingMotto: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en: {
    meta: { langName: 'English', dateLocale: 'en-US' },
    nav: {
      brand: 'DN-X1600 CFW',
      safety: 'Safety',
      patcher: 'Patcher',
      filters: '24 Filters',
      versions: 'Versions',
      board: 'Test Board',
    },
    hero: {
      vfdLine1: '<<HACK OR NOTHING>> v3.4',
      vfdLine2: 'DENON DN-X1600 · 24 FILTERS · AUTO-BPM · MAC USB',
      headline: 'Rediscover the 16-year-old Denon DN-X1600 with your own ears.',
      subline:
        'Full respect to the DJM — now let us talk gently about a modern society asking DJs to invest $2,000 in a mixer (～\'ω\'　)～',
      aiDisclosureTitle: 'Honest Disclosure — AI-Built Without Reading Raw Code',
      aiDisclosureBody:
        'This firmware was created with Antigravity AI. I have not read the actual low-level code myself and I do not have firmware engineering expertise. Please treat it strictly as an unverified experiment and use at your own risk.',
      tributeLead:
        'With warm respect for the Denon engineers who poured absurd hardware craft into this tank 16 years ago, and to whatmeansgithub.',
      tributeBody:
        'Patch your own official Denon v2000 firmware entirely inside your browser to unlock 24 custom filter characters, an upgraded high-precision Auto-BPM counter, and Mac UAC 2.0 USB class-compliance.',
      primaryCta: 'Open Browser Patcher',
      secondaryCta: 'Read Safety Guide First',
      stats: {
        filtersLabel: 'Total Filters',
        filtersValue: '24 (12 × 2)',
        buildsLabel: 'Release Builds',
        buildsValue: 'v3.4 A / B / C',
        statusLabel: 'Prototype Age',
        statusValue: '10 Days Old · Beta',
        usbLabel: 'USB Audio',
        usbValue: 'PC ASIO / Mac UAC2',
      },
    },
    safety: {
      sectionTitle: 'Read This First — Safety Guide',
      sectionSubtitle: 'Color-coded so nothing important gets skipped. Give these four blocks 30 seconds before flashing.',
      bannerHeadline: 'AI-Generated Prototype — No Code Audit & Strictly at Your Own Risk',
      bannerBody:
        'Built using Antigravity AI by a non-engineer who has not audited the underlying binary code, with only a few hours of real hardware runtime so far. Never assume it is bug-free—start at minimum volume and test cautiously.',
      cards: {
        hearing: {
          label: 'CRITICAL · DANGER',
          title: 'Protect Your Ears, Children, and Pets',
          points: [
            'Modified filters can generate extremely high sound pressure levels—dangerous on loud or distorted PA systems.',
            'An unexpected crash or hardware overflow could emit sudden full-scale noise capable of permanently harming you, bystanders, children, or pets.',
            'Always start with volume at minimum and raise levels gradually.',
          ],
        },
        prototype: {
          label: 'USAGE RULE · CAUTION',
          title: 'Only 10 Days Old — Quiet Home Testing Only',
          points: [
            'Mature CFW ideally needs 100+ hours of field testing; this prototype currently has only a few hours.',
            'Do NOT use in clubs, public venues, or high-SPL sound systems right now.',
            'Please wait at least 3 months for worldwide bug reports before considering home parties or small dance bars.',
          ],
        },
        headphone: {
          label: 'EAR DEFENSE · TIP',
          title: 'Cut Headphone Lows by -10 dB to Save Ear Stamina',
          pathLabel: 'Mixer Menu Path',
          pathValue: 'Utility → Audio → Head[Phones] → 4 clicks right → Low -10 dB',
          points: [
            'Blasting these aggressive filters in headphones will chew through your ears’ weekly stamina fast.',
            'Keep monitoring lower than usual, and consider dropping Head[Phones] Low EQ to -10 dB as an extra precaution (not a guarantee).',
          ],
        },
        efxQuirks: {
          label: 'KNOWN QUIRKS · EFX',
          title: 'Extra Care Needed on Versions A and C',
          points: [
            'Issues observed during development of earlier versions: rare crashes while switching EFX, master meter pegging at max, occasional loss of saved presets (Beat Breaker / Headphone EQ / USB) after hours powered off, and Ping-Pong Delay pops.',
            'Version B leaves the EFX engine 100% stock and untouched (though filters and Auto-BPM are still modified, so B is not guaranteed bug-free either).',
          ],
        },
      },
      macCreditTitle: 'Mac USB Integration & Huge Thanks to whatmeansgithub',
      macCreditBody:
        'Tested on Windows 11 Home—I do not own a Mac myself, so Mac UAC 2.0 class-compliance is powered by whatmeansgithub’s generous DN-X1700 / DN-X1600 / DN-X600 USB code (PC keeps official ASIO compatibility, Mac runs driverless). Without your work, I would never have dared take on this project. Mac user test reports are warmly welcomed!',
      macCreditLink: 'whatmeansgithub on GitHub',
    },
    patcher: {
      sectionTitle: 'Client-Side Firmware Patcher',
      sectionSubtitle: 'Zero copyrighted ROMs hosted here. Drop your official Denon package and patch locally in your browser.',
      noRomNotice: 'Your files never leave your computer—100% local JavaScript unzip, SHA-256 verification, and binary patching.',
      step1Label: 'STEP 01',
      step1Title: 'Download Official Denon DN-X1600 v2000 Firmware',
      step1Desc:
        'Grab the official v2000 firmware package (.zip or extracted .bin) from Denon DJ’s legacy support page (Legacy Products → DN-X1600).',
      step1Btn: 'Denon DJ Official Downloads',
      step1RefLink: 'Reference: whatmeansgithub DN-X1600',
      step2Label: 'STEP 02',
      step2Title: 'Choose Your CFW Build Variant',
      step3Label: 'STEP 03',
      step3Title: 'Drop Official .zip or .bin to Build Your CFW',
      dropHint: 'Drag & drop official DN-X1600 v2000 .zip or .bin here',
      dropSubhint: 'Accepts raw .zip directly (pure-JS auto unzip, SHA-256 & 32-bit LE checksum verification)',
      selectFileBtn: 'Choose File',
      patchStatusReady: 'Patch definitions loaded (v3.4 A / B / C ready)',
      patchStatusMissing: 'Patch JSON not loaded yet (generate via bottom Easter egg or load manually)',
      patchLoadManualBtn: 'Load patches_v34.json',
      patchOpenStudioHint: 'Or build a fresh patch JSON using the hidden 2-file diff tool at the bottom',
      steps: {
        read: 'Reading file',
        unzip: 'Unzipping ZIP',
        verifyBase: 'Verifying v2000 ROM',
        applyDiff: 'Applying diff patch',
        verifyOutput: 'Verifying SHA-256',
      },
      resultReadyTitle: 'Patched & Bit-Verified!',
      resultDownloadBtn: 'Download Patched .BIN',
      resultFileName: 'Output Filename',
      resultSha256: 'Output SHA-256',
      resultChecksum: '32-bit LE Checksum',
      resultMatched: '100% bit-identical to published SHA-256',
      resultCustomMatch: '100% matched against loaded patch manifest',
      resetBtn: 'Patch another file',
      errors: {
        noPatchData:
          'patches_v34.json is not loaded yet. Place it in your repository public root, click "Load patches_v34.json" above, or generate it in the hidden 2-file diff builder at the bottom.',
        zipNoBin: 'No DN-X1600 .bin firmware found inside that ZIP archive. Please verify it is the official v2000 package.',
        baseMismatch: 'Input file SHA-256 does not match the expected official DN-X1600 v2000 vanilla ROM.',
        sizeMismatch: 'Input ROM byte length does not match expected v2000 ROM size.',
        outputMismatch: 'Patched output SHA-256 did not match the expected checksum. Please re-check your patch JSON.',
        generic: 'Patching failed. Please verify your input file format.',
      },
    },
    filters: {
      sectionTitle: '24 Filter Variations',
      sectionSubtitle: '12 distinct characters × Normal & Isolator modes. Pair freely with any mixer EFX—no restrictions.',
      menuPathLabel: 'Mixer Menu Path',
      menuPathValue: 'Utility → Audio → ParaSet',
      normalTab: 'Normal (12)',
      isolatorTab: 'Isolator (12 · suffix i)',
      normalSummary: 'Stock-relative bank gain (V_NormBoost = -0.04500f; XONE-style continuous sweep from 7 o’clock bypass vs Stock 12 o’clock split). Retains musical continuity at knob extremes without cutting completely silent.',
      isolatorSummary:
        'Stock-relative bank gain (V_IsoBoost = -0.04250f, mid-dip guard V_MidDGuard = 0.022f). Holds full body and shimmer up to 16:40 with calmer ear-friendly pressure, then glides smoothly to dead silence over the final 8 steps (16:40–17:00) via an S-curve fade. Supports i+i combos.',
      favoriteTag: 'Author Favorite (～\'ω\'　)～',
      favoriteNote: 'My personal favorites are ACID and TUBE—go discover which one speaks to you!',
      spiritTitle: 'Like an 8-bit manual: we leave room for your own discovery',
      spiritBody:
        'Because per-user custom filter editing could not be fitted in, we packed 12 sought-after characters into both Normal and Isolator modes. Remember 8-bit manuals—they gave you just enough to start and left the magic to exploration. Here are only a few tuning hints; trust your own ears.',
      tuningTitle: 'v3.4 Filter Tuning Highlights (Dev Notes)',
      tuningLead: 'A labor of love built with Antigravity—tuned for tactile knob feel and presence.',
      tuningItems: [
        {
          id: 'ISO',
          name: 'All 12 Isolators (...i)',
          desc: 'Calibrated relative to Stock FW (V_IsoBoost = -0.04250f with 12 o’clock mid-dip guard V_MidDGuard = 0.022f). Full body stays alive until 16:40, followed by a delicate S-curve fade (u²(3-2u)) across the last 8 steps to 17:00.',
        },
        {
          id: 'DF303',
          name: 'DF303 / DF303 i',
          desc: 'Completely rebuilt beyond an ACID variant—now a thick, growling low-mid bassline specialist (14% twin-peak + low-mid pulse emphasis).',
        },
        {
          id: 'PCDJ',
          name: 'PCDJ / PCDJ i',
          desc: 'Redesigned into a lush, wet, full-bodied Traktor-inspired sweep from end to end.',
        },
        {
          id: 'TUBE',
          name: 'TUBE / TUBE i',
          desc: 'Reinforced into a rigid, harmonic-rich vacuum-tube character with gritty drive.',
        },
        {
          id: 'DJM-V',
          name: 'DJM-V / DJM-V i',
          desc: 'Tuned with a continuous Pioneer-style progressive curve moving smoothly from 19:05 all the way to 17:00.',
        },
        {
          id: 'XONE',
          name: 'XONE1 · XONE2 / ACID · ECSTSY',
          desc: 'XONE2 balances forgiving punch; XONE1 preserves its cool, fatigue-free core (14% stagger). ACID & ECSTSY keep their beloved voices while benefiting from the Stock-relative Isolator sustain.',
        },
      ],
    },
    versions: {
      sectionTitle: 'Build Comparison & Official SHA-256',
      sectionSubtitle: 'Pick between A, B, and C depending on how conservative you want your test session to be.',
      commonTitle: 'Included in Every Build (A / B / C)',
      commonFeatures: [
        'All 24 filter variations (12 characters × Normal / Isolator)',
        'Upgraded high-precision Auto-BPM counter',
        'whatmeansgithub Mac UAC 2.0 USB audio integration',
      ],
      commonLevels: 'Stock-Relative Bank Gain: Normal -0.04500f · Isolator -0.04250f · MidGuard +0.022f',
      tableHeaders: {
        variant: 'Build',
        summary: 'What Is Included',
        fpu: '7th-Order FPU Drive',
        efx: 'EFX Engine',
        caution: 'Risk Profile',
      },
      variants: {
        A: {
          title: 'Version A — Full',
          shortTag: 'Full Mod · Most Experimental',
          summary: 'All filter mods, 7th-order polynomial FPU overdrive, and bug-fixed modified EFX section.',
          configLine: '24 Filters + 7th-Order FPU Overdrive + Modded EFX + High-Precision Auto-BPM',
          fpuLabel: 'ON (Full Drive)',
          efxLabel: 'Modified (Caution)',
          cautionLabel: 'Highest Caution',
        },
        B: {
          title: 'Version B — Stock EFX',
          shortTag: '100% Stock EFX · Most Conservative EFX',
          summary: 'All filter mods and 7th-order FPU overdrive, while keeping the EFX engine completely untouched stock.',
          configLine: '24 Filters + 7th-Order FPU Overdrive + 100% Stock EFX + High-Precision Auto-BPM',
          fpuLabel: 'ON (Full Drive)',
          efxLabel: '100% Stock',
          cautionLabel: 'Safest EFX Choice',
        },
        C: {
          title: 'Version C — Reduced FPU',
          shortTag: 'FPU Drive OFF + Modded EFX',
          summary: 'All filter mods with 7th-order FPU overdrive disabled for lighter filter math, plus modified EFX.',
          configLine: '24 Filters (FPU Overdrive OFF) + Modded EFX + High-Precision Auto-BPM',
          fpuLabel: 'OFF (Reduced Load)',
          efxLabel: 'Modified (Caution)',
          cautionLabel: 'Conservative Filter',
        },
      },
      copyHash: 'Copy SHA-256',
      copiedHash: 'Copied',
      noteB: 'Start with Version B if you want to avoid any modified-EFX crash risk.',
      noteC: 'Pick Version C if you prefer lighter filter processing without 7th-order FPU overdrive.',
      noteAll: 'Note: Even Version B modifies the filter engine and Auto-BPM counter—no build is guaranteed bug-free.',
    },
    board: {
      sectionTitle: 'Community Test & Safety Board',
      sectionSubtitle:
        'Drop your honest star rating, which build (A / B / C) you tested, whether it felt safe, and your favorite filter—emojis warmly welcome ٩(๑❛ᴗ❛๑)۶',
      statsTotal: 'Total Reports',
      statsAvg: 'Avg Rating',
      statsSafe: 'Stable Reports',
      formTitle: 'Submit Your Field Report',
      identityModeLabel: 'Posting Identity',
      anonOption: 'Post Anonymously',
      namedOption: 'Show My Handle / Account',
      handlePlaceholder: 'DJ name, GitHub, Reddit, or X handle (max 40 chars)',
      googleFillBtn: 'Auto-fill with Google Account (also unlocks delete)',
      googleSignedInAs: 'Signed in as:',
      googleSignOutBtn: 'Sign out',
      versionLabel: 'Build Tested',
      ratingLabel: 'Star Rating',
      safetyLabel: 'Safety Impression',
      safetyOptions: {
        safe: 'Solid & Stable',
        minor_issue: 'Minor Quirk / Small Bug',
        danger_crash: 'Crash / Loud Noise Warning',
      },
      filterLabel: 'Favorite Filter (optional)',
      filterNone: 'Still exploring / None yet',
      platformLabel: 'Host OS (USB / Flashing)',
      commentLabel: 'Experience, Hours Tested & Bug Notes (Emoji-Friendly)',
      commentPlaceholder:
        'e.g. Tested v3.4B at low home volume for 2 hours—ACID i sounds awesome 🎧 Mac USB audio worked cleanly too 🍎',
      emojiHint: 'Quick-insert emoji:',
      submitBtn: 'Post Field Report',
      submittingBtn: 'Submitting...',
      submitSuccess: 'Report published! Thank you for helping make v3.4 safer for everyone 🙏',
      submitError: 'Could not submit report. Please check your inputs and try again.',
      filterAllVersions: 'All Builds',
      filterAllSafety: 'All Statuses',
      emptyList: 'No reports yet—be the first DJ to share your bench test!',
      loadingList: 'Loading community reports...',
      deleteBtn: 'Delete',
      anonymousBadge: 'Anonymous Tester',
      verifiedBadge: 'Verified',
    },
    easterEgg: {
      triggerText: 'SERVICE MODE · <<HACK OR NOTHING>>',
      triggerHint: 'Hidden hardware-nerd bonus at the bottom of the rack',
      closeBtn: 'Close Console',
      title: 'Hidden Engineer Room — 2-File Diff & Patch JSON Builder',
      subtitle:
        'Nice catch! Compare your local vanilla v2000 .bin against your modded A/B/C .bin files entirely in the browser, export a fresh patches_v34.json, and hot-load it straight into the patcher above.',
      stepBase: '1. Official Vanilla Base ROM (base_vanilla.bin)',
      stepBaseHint: 'Select your unmodified Denon DN-X1600 v2000 .bin',
      stepVariants: '2. Modded CFW ROMs (Load any subset of A / B / C)',
      stepVariantsHint: 'Drop or pick modded .bin files for v3.4A, v3.4B, and/or v3.4C',
      generateBtn: 'Compare All Bytes & Build Patch JSON',
      generatingBtn: 'Diffing binaries & computing SHA-256...',
      downloadJsonBtn: 'Download patches_v34.json',
      downloadJsBtn: 'Download patches_v34.js (local file:// wrapper)',
      hotLoadBtn: 'Hot-Load into Patcher Above to Test Now',
      hotLoadedBadge: 'Loaded into live patcher!',
      summaryTitle: 'Diff Summary',
      changedBytesLabel: 'Changed Bytes',
      chunksLabel: 'Diff Chunks',
      checksumLabel: '32-bit LE Checksum',
      baseHashLabel: 'Vanilla Base SHA-256',
      deployGuide:
        'Place the downloaded patches_v34.json inside your repository public/ folder (or next to index.html) so visitors automatically load your patch data.',
    },
    footer: {
      respectLine: 'Dedicated to the Denon DN-X1600 engineers of 16 years ago, whatmeansgithub, and hardware explorers everywhere.',
      disclaimerLine: 'Denon DJ and DN-X1600 are trademarks of their respective owners. No official firmware binaries are hosted or redistributed here.',
      closingMotto: 'Experiment with care, share what you find, and above all—protect your hearing. HACK OR NOTHING.',
    },
  },

  ja: {
    meta: { langName: '日本語', dateLocale: 'ja-JP' },
    nav: {
      brand: 'DN-X1600 CFW',
      safety: '安全確認',
      patcher: 'パッチャー',
      filters: '24種フィルター',
      versions: 'A/B/C比較',
      board: '検証掲示板',
    },
    hero: {
      vfdLine1: '<<HACK OR NOTHING>> v3.4',
      vfdLine2: 'DENON DN-X1600 · 24 FILTERS · AUTO-BPM · MAC USB',
      headline: '16年前の名機 DN-X1600 を、あなたの耳で再発見する。',
      subline:
        'DJM への敬意は忘れず——ところで DJ 機材に 2,000 ドルを投資させる現代社会について今から語ろうと思います (～\'ω\'　)～',
      aiDisclosureTitle: '【正直な開示】Antigravity（AI）制作・コード未読＆専門知識なし',
      aiDisclosureBody:
        'このファームウェアは Antigravity で作成したため、作者自身は実際のコードを読んでおらず、ファームウェアの専門知識もありません。完全な実験作として必ず自己責任・極小音量から慎重にお試しください。',
      tributeLead: '16年前にあれほどの物量を投下した Denon 開発陣と、先駆者 whatmeansgithub 氏へ敬意を込めて。',
      tributeBody:
        '公式ファームウェア v2000 からブラウザ内だけで安全にパッチを当て、24種のフィルター・高精度 Auto-BPM・Mac 向け UAC 2.0 USB コードを備えた実験的カスタムファームウェアを生成できます。',
      primaryCta: 'ブラウザでパッチ生成へ進む',
      secondaryCta: 'まず安全ガイドを読む',
      stats: {
        filtersLabel: 'フィルター総数',
        filtersValue: '24種 (12×2)',
        buildsLabel: '公開ビルド',
        buildsValue: 'v3.4 A / B / C',
        statusLabel: 'プロトタイプ年齢',
        statusValue: '生後10日 · 要検証',
        usbLabel: 'USB オーディオ',
        usbValue: 'PC ASIO / Mac UAC2',
      },
    },
    safety: {
      sectionTitle: '最初に必ず読む安全ガイド',
      sectionSubtitle: '大事なことだけ色分けしました。フラッシュ前に30秒だけ目を止めてください。',
      bannerHeadline: 'AI制作プロトタイプ・コード未検証・完全自己責任です',
      bannerBody:
        'Antigravity（AI）で作成しており、作者に専門知識はなく実際のコードも読んでいません。実機稼働も数時間のみのため、「バグ無しで動く」とは決して信じず、最初は必ず極小音量から恐恐と試してください。',
      cards: {
        hearing: {
          label: '最重要 · 危険',
          title: '聴覚・ペット・子どもを守ってください',
          points: [
            '改造フィルターは非常に高い音圧を出力します。大音量や歪んだPAでは極めて危険です。',
            '暴走やハードウェアのオーバーフロー時に予期せぬ爆音が出る可能性があり、あなた自身・周囲の人・子ども・ペットの聴覚を深刻に傷つける恐れがあります。',
            '必ずボリューム最小から始め、少しずつ上げてください。',
          ],
        },
        prototype: {
          label: '運用ルール · 注意',
          title: '生後10日歳 — 家庭の低音量検証に限定',
          points: [
            'CFW は本来 100 時間以上の実機検証が理想ですが、現在はまだ数時間のみの検証段階です。',
            'クラブ・公共会場・大音量環境では絶対に使用しないでください。',
            '最低でもあと3ヶ月間、世界中から深刻なバグ報告が出ないのを見届けてから、ホームパーティや小さなダンスバーをご検討ください。',
          ],
        },
        headphone: {
          label: '耳の防衛策 · 推奨',
          title: 'ヘッドフォンは低音 -10 dB で体力を温存',
          pathLabel: 'ミキサー設定手順',
          pathValue: 'Utility → Audio → Head[Phones] → ツマミ右に4回 → Low -10 dB',
          points: [
            'ヘッドフォンで爆音使用すると、フィルターがあなたの聴覚の「その週の体力」をごりごり削ります。',
            'いつもより控えめな音圧で使い、Head[Phones] の低音を -10 dB に落とすのも賢い予防策です（完全保護を保証するものではありません）。',
          ],
        },
        efxQuirks: {
          label: '既知の挙動 · EFX',
          title: '特に Version A と C のエフェクターに注意',
          points: [
            '過去のバージョンで開発中に確認された現象：EFX 切替中のまれなクラッシュ、マスターメーター最大張り付き、電源OFF数時間後の設定消失（Beat Breaker / Headphone EQ / USB等）、Ping-Pong Delay のポップノイズ。',
            'Version B は EFX を完全純正のまま無改造です（ただしフィルターと BPM は改造済みのため、B でも無保証です）。',
          ],
        },
      },
      macCreditTitle: 'Mac 向け USB コード統合 ＆ whatmeansgithub 氏への感謝',
      macCreditBody:
        '制作者は Windows 11 Home で実機起動を確認しており Mac 本体を所有していませんが、DN-X1700 / DN-X1600 / DN-X600 に親切な CFW を公開してくださった whatmeansgithub 氏の Mac 向け USB コード（PC＝公式ASIO互換／Mac＝UAC 2.0ドライバレス）を統合しています。あなたがいなければ僕もチャレンジしようと思いませんでした。Mac ユーザーの方からの動作報告をお待ちしています！',
      macCreditLink: 'whatmeansgithub 氏 (GitHub)',
    },
    patcher: {
      sectionTitle: 'Web ファームウェアパッチャー',
      sectionSubtitle: '公式ファームウェアは一切再配布しません。あなたのブラウザ内だけで安全にパッチを生成します。',
      noRomNotice: 'アップロードしたファイルはサーバーに送信されず、100% お使いの PC ブラウザ内だけで処理されます。',
      step1Label: 'STEP 01',
      step1Title: 'Denon 公式から v2000 ファームウェアを取得',
      step1Desc:
        'Denon DJ 公式ダウンロードページ（Legacy Products → DN-X1600）から公式 v2000 パッケージ（.zip または展開済みの .bin）をPCに保存してください。',
      step1Btn: 'Denon DJ 公式ダウンロードへ',
      step1RefLink: '参考: whatmeansgithub DN-X1600',
      step2Label: 'STEP 02',
      step2Title: '生成する CFW バージョンを選択',
      step3Label: 'STEP 03',
      step3Title: '公式 .zip または .bin をドロップしてパッチ生成',
      dropHint: '公式 DN-X1600 v2000 の .zip または .bin をここにドラッグ＆ドロップ',
      dropSubhint: 'ZIP のまま投入OK（外部ライブラリ不要・ブラウザ内で自動解凍＆SHA-256検証）',
      selectFileBtn: 'ファイルを選択',
      patchStatusReady: 'パッチ定義読み込み済み（v3.4 A/B/C 対応）',
      patchStatusMissing: 'パッチ定義 JSON 未配置（下の隠しツールで生成 or 手動読み込みしてください）',
      patchLoadManualBtn: 'patches_v34.json を読み込む',
      patchOpenStudioHint: '最下部の隠しエンジニアツールから 2ファイル比較で生成できます',
      steps: {
        read: 'ファイル読込',
        unzip: 'ZIP展開',
        verifyBase: 'v2000検証',
        applyDiff: '差分適用',
        verifyOutput: 'SHA-256検証',
      },
      resultReadyTitle: 'パッチ生成 ＆ 検証完了！',
      resultDownloadBtn: 'パッチ済み .BIN をダウンロード',
      resultFileName: '出力ファイル名',
      resultSha256: '出力 SHA-256',
      resultChecksum: '32-bit LE チェックサム',
      resultMatched: '公式公開 SHA-256 と 100% ビット完全一致',
      resultCustomMatch: 'パッチ定義の期待ハッシュと 100% 一致',
      resetBtn: '別のファイルを処理する',
      errors: {
        noPatchData:
          'patches_v34.json がまだ読み込まれていません。リポジトリの public/ フォルダに配置するか、上の「patches_v34.json を読み込む」ボタン、またはページ最下部の隠し2ファイル比較ツールから生成・反映してください。',
        zipNoBin: 'ZIP ファイル内に DN-X1600 の .bin ファームウェアが見つかりませんでした。公式 v2000 パッケージか確認してください。',
        baseMismatch: '入力ファイルの SHA-256 が公式純正 DN-X1600 v2000 ROM と一致しません。別の機種・バージョンではないか確認してください。',
        sizeMismatch: '入力 ROM のファイルサイズが想定と一致しません。公式 v2000 の .bin を使用してください。',
        outputMismatch: 'パッチ後の SHA-256 が期待値と一致しませんでした。パッチ定義ファイルを確認してください。',
        generic: 'パッチ処理中にエラーが発生しました。ファイル形式を確認してください。',
      },
    },
    filters: {
      sectionTitle: '24種類のフィルター図鑑',
      sectionSubtitle: '12キャラクター × Normal / Isolator の全24バリエーション。エフェクターとの組み合わせ制限は一切ありません。',
      menuPathLabel: 'ミキサーでの選択パス',
      menuPathValue: 'Utility → Audio → ParaSet',
      normalTab: 'Normal（12種）',
      isolatorTab: 'Isolator（12種 · 末尾 i）',
      normalSummary: '純正比バンクゲイン補正（V_NormBoost = -0.04500f ／ 純正の12時分岐を廃止し左端7時バイパスからの XONE 型連続変化へ統一）。ノブ終端でも音が完全に途切れず、自然な馴染みとキャラクターを楽しめます。',
      isolatorSummary:
        '純正比バンクゲイン補正（V_IsoBoost = -0.04250f ／ 12時中域ダンプ抑止 V_MidDGuard = 0.022f）。耳に優しい純正比バランスを保ちつつ、ノブ終端 16:40〜17:00 の最後の 8 ステップだけで滑らかな S カーブでスッと無音へ消える「和食的」余韻設計。i+i 設定も可能。',
      favoriteTag: '作者のお気に入り (～\'ω\'　)～',
      favoriteNote: '私のお気に入りは ACID と TUBE です！あなただけのお気に入りを見つけてください。',
      spiritTitle: '8bit 時代の説明書のように、全容はあえて書きません',
      spiritBody:
        'ユーザー個別のカスタム機能は実装できませんでしたが、その分みなさんが欲しがる 12 キャラクターを Normal と Isolator の両方に込めました。8bit 時代の説明書には最低限のことしか書かれておらず、その先は耳と実験に委ねられていました。あなたの感じ方を最優先にしたいので、開発ノートのヒントだけ置いておきます。',
      tuningTitle: 'v3.4 フィルター全面チューニング・開発ノート（抜粋）',
      tuningLead: 'Antigravity と私の自信作。実機でノブをひねったときの手応えと余韻にこだわりました。',
      tuningItems: [
        {
          id: 'ISO',
          name: 'Isolator 全12種 (...i)',
          desc: '純正比ベースで再整理（V_IsoBoost = -0.04250f・12時中域ダンプ抑止 V_MidDGuard = 0.022f）。過度な音圧を抑えつつ 16:40 まで余韻をキープし、最後の 16:40〜17:00（8ステップ）だけで S カーブ（u²(3-2u)）によりスッと無音へ溶けます。',
        },
        {
          id: 'DF303',
          name: 'DF303 / DF303 i',
          desc: 'ACID の下位互換から完全脱却。14% ツインピーク＋低中域パルス強調で、中低域がブイブイうねる極太ベースライン特化へ全面再構築。',
        },
        {
          id: 'PCDJ',
          name: 'PCDJ / PCDJ i',
          desc: '端から端まで濡れたシズル感と太さが出る、強化版 Traktor 風フィルターへ再設計。',
        },
        {
          id: 'TUBE',
          name: 'TUBE / TUBE i',
          desc: '荒れ狂う倍音成分と硬質なドライブ感を強めた、リジッドな真空管キャラクターへ強化。',
        },
        {
          id: 'DJM-V',
          name: 'DJM-V / DJM-V i',
          desc: '19:05 のひねり始めから 17:00 の終わりまで無段階に変化し続ける Pioneer 系プログレッシブカーブへ調整。',
        },
        {
          id: 'XONE',
          name: 'XONE1・XONE2 / ACID・ECSTSY',
          desc: 'XONE2 は柔らかなバランスと適度な音圧、XONE1 は聴き疲れしないクールな 14% スタガー基準。ACID / ECSTSY も好評の個性を維持したまま純正比ベースの落ち着いたアイソ余韻へ調整。',
        },
      ],
    },
    versions: {
      sectionTitle: 'バージョン比較 ＆ 公式識別ハッシュ',
      sectionSubtitle: '用途とリスク許容度に合わせて A / B / C の 3 ビルドから選べます。',
      commonTitle: '全バージョン（A / B / C）共通搭載',
      commonFeatures: [
        '24種類のフィルターバリエーション（12キャラクター × Normal / Isolator）',
        '改良された高精度 Auto-BPM カウンター',
        'whatmeansgithub 氏の Mac 向け USB オーディオコード統合',
      ],
      commonLevels: '純正比バンクゲイン補正：Normal -0.04500f · Isolator -0.04250f · 12時中域ガード +0.022f',
      tableHeaders: {
        variant: 'バージョン',
        summary: '構成概要',
        fpu: '7次多項式 FPU過駆動',
        efx: 'エフェクター (EFX)',
        caution: '保守性・注意度',
      },
      variants: {
        A: {
          title: 'Version A — Full',
          shortTag: 'フル改造 · 最も実験的',
          summary: 'すべてのフィルター改造、7次多項式 FPU 過駆動、バグ修正を施した改造済み EFX を全搭載。',
          configLine: '24種フィルター + 7次多項式FPU過駆動 + 改造EFX + 高精度Auto-BPM',
          fpuLabel: 'ON (過駆動あり)',
          efxLabel: '改造済み (要警戒)',
          cautionLabel: '最高注意',
        },
        B: {
          title: 'Version B — Stock EFX',
          shortTag: 'EFX完全純正 · 最も保守的',
          summary: 'すべてのフィルター改造と 7次多項式 FPU 過駆動を搭載。EFX セクションは完全純正のまま無改造。',
          configLine: '24種フィルター + 7次多項式FPU過駆動 + 完全純正EFX + 高精度Auto-BPM',
          fpuLabel: 'ON (過駆動あり)',
          efxLabel: '完全純正 (無改造)',
          cautionLabel: 'EFX面で最保守',
        },
        C: {
          title: 'Version C — Reduced FPU',
          shortTag: 'FPU過駆動OFF + 改造EFX',
          summary: '7次多項式 FPU 過駆動を無効化し、フィルター処理を軽量化。EFX はバグ修正済みの改造版を搭載。',
          configLine: '24種フィルター (FPU過駆動OFF) + 改造EFX + 高精度Auto-BPM',
          fpuLabel: 'OFF (軽量処理)',
          efxLabel: '改造済み (要警戒)',
          cautionLabel: 'フィルター面で保守的',
        },
      },
      copyHash: 'SHA-256 コピー',
      copiedHash: 'コピー完了',
      noteB: 'EFX のクラッシュを避けたい場合はまず Version B をおすすめします。',
      noteC: 'フィルター演算の負荷を抑えたい場合は Version C を選べます。',
      noteAll: '※ただし B であってもフィルターと BPM カウンターは改造されているため、安全性・安定性は無保証です。',
    },
    board: {
      sectionTitle: '実機検証 ＆ 感想掲示板',
      sectionSubtitle:
        '感じたままの評価スター、遊んだバージョン（A/B/C）、安全そうかどうか、お気に入りフィルターを絵文字まじりで気軽に教えてください ٩(๑❛ᴗ❛๑)۶',
      statsTotal: '総レポート数',
      statsAvg: '平均スター',
      statsSafe: '安定報告率',
      formTitle: '検証レポートを投稿する',
      identityModeLabel: '投稿者名のスタイル',
      anonOption: '匿名で投稿する',
      namedOption: '自分のアカウント・名前を出す',
      handlePlaceholder: 'DJネーム / GitHub / X アカウント名など (40文字以内)',
      googleFillBtn: 'Googleアカウントで名前を自動入力（削除権限も付与）',
      googleSignedInAs: '連携中:',
      googleSignOutBtn: '連携解除',
      versionLabel: 'テストしたバージョン',
      ratingLabel: '総合評価（スター）',
      safetyLabel: '安全そうかどうかの手応え',
      safetyOptions: {
        safe: '問題なし・安定して動作',
        minor_issue: '軽い違和感・小さなバグあり',
        danger_crash: 'クラッシュ・爆音など危険挙動あり',
      },
      filterLabel: 'お気に入りフィルター（任意）',
      filterNone: 'まだ探索中 / 選択なし',
      platformLabel: '使用 OS（USB・書込環境）',
      commentLabel: '感想・長時間稼働ログ・バグ報告（絵文字OK）',
      commentPlaceholder:
        '例：v3.4B を自宅の小さな音で2時間ほどテストしました！ACID i の余韻が最高です🎧 Mac でも USB 認識しました🍎',
      emojiHint: 'ワンクリックで絵文字を挿入:',
      submitBtn: '掲示板に投稿する',
      submittingBtn: '送信中...',
      submitSuccess: 'レポートを投稿しました！貴重なフィードバックありがとうございます 🙏',
      submitError: '投稿に失敗しました。入力内容をご確認のうえもう一度お試しください。',
      filterAllVersions: '全バージョン',
      filterAllSafety: '全ステータス',
      emptyList: 'まだレポートがありません。最初の実機テスターとして感想を残してみてください！',
      loadingList: 'レポートを読み込み中...',
      deleteBtn: '削除',
      anonymousBadge: '匿名テスター',
      verifiedBadge: '本人確認済み',
    },
    easterEgg: {
      triggerText: 'SERVICE MODE · <<HACK OR NOTHING>>',
      triggerHint: '下まで読んでくれた機材マニア向けの隠し機能',
      closeBtn: 'コンソールを閉じる',
      title: '隠しエンジニア室 — 2ファイル比較 ＆ パッチ JSON ビルダー',
      subtitle:
        'おめでとう、よく見つけました！手元の公式純正 v2000 .bin と改造済み .bin（A/B/C）をブラウザ内だけでバイト比較し、このサイト用の新しい patches_v34.json を直接生成・即テストできます。',
      stepBase: '1. 公式純正ベース ROM（base_vanilla.bin）',
      stepBaseHint: '公式 DN-X1600 v2000 の無改造 .bin を選択',
      stepVariants: '2. 改造済み CFW ROM（必要なバージョンだけ選択可）',
      stepVariantsHint: 'A / B / C の改造済み .bin をドロップまたは選択（1つからでも生成OK）',
      generateBtn: '全バイト比較してパッチ JSON を生成',
      generatingBtn: 'バイナリ比較 ＆ SHA-256 計算中...',
      downloadJsonBtn: 'patches_v34.json を保存',
      downloadJsBtn: 'patches_v34.js を保存（ローカル file:// 互換）',
      hotLoadBtn: 'この画面のパッチャーへ今すぐ反映してテスト',
      hotLoadedBadge: '上のパッチャーに反映済み！',
      summaryTitle: '差分抽出結果',
      changedBytesLabel: '差分バイト数',
      chunksLabel: 'チャンク数',
      checksumLabel: '32-bit LE チェックサム',
      baseHashLabel: '純正ベース ROM SHA-256',
      deployGuide:
        '保存した patches_v34.json を GitHub リポジトリの public/ フォルダ（または index.html と同じ階層）に置くだけで、次回から自動読み込みされます。',
    },
    footer: {
      respectLine: '16年前の Denon DN-X1600 開発陣、whatmeansgithub 氏、そして世界中のハードウェア探求者たちへ。',
      disclaimerLine: 'Denon DJ および DN-X1600 は各権利者の商標です。本サイトは公式ファームウェアを一切ホスト・再配布しません。',
      closingMotto: '慎重に実験し、何よりもあなたの聴覚を大切に。HACK OR NOTHING.',
    },
  },

  es: {
    meta: { langName: 'Español', dateLocale: 'es-ES' },
    nav: {
      brand: 'DN-X1600 CFW',
      safety: 'Seguridad',
      patcher: 'Parcheador',
      filters: '24 Filtros',
      versions: 'Versiones',
      board: 'Foro',
    },
    hero: {
      vfdLine1: '<<HACK OR NOTHING>> v3.4',
      vfdLine2: 'DENON DN-X1600 · 24 FILTERS · AUTO-BPM · MAC USB',
      headline: 'Redescubre el clásico Denon DN-X1600 de hace 16 años con tus propios oídos.',
      subline:
        'Con todo respeto a la DJM — hablemos con humor sobre una sociedad moderna que pide 2.000 dólares por una mesa DJ (～\'ω\'　)～',
      aiDisclosureTitle: 'Aviso honesto — Creado con Antigravity AI sin leer el código',
      aiDisclosureBody:
        'Este firmware fue generado con Antigravity AI. No he leído el código real y no tengo conocimientos técnicos de programación de firmware. Úsalo estrictamente como experimento y bajo tu propia responsabilidad.',
      tributeLead:
        'Con cálido respeto hacia los ingenieros de Denon de hace 16 años y a whatmeansgithub.',
      tributeBody:
        'Parchea tu propio firmware oficial Denon v2000 directamente en tu navegador para obtener 24 filtros, Auto-BPM de alta precisión y audio USB UAC 2.0 para Mac.',
      primaryCta: 'Abrir parcheador web',
      secondaryCta: 'Leer guía de seguridad',
      stats: {
        filtersLabel: 'Filtros totales',
        filtersValue: '24 (12 × 2)',
        buildsLabel: 'Versiones',
        buildsValue: 'v3.4 A / B / C',
        statusLabel: 'Edad del prototipo',
        statusValue: '10 días · Beta',
        usbLabel: 'Audio USB',
        usbValue: 'PC ASIO / Mac UAC2',
      },
    },
    safety: {
      sectionTitle: 'Lee esto primero — Guía de seguridad',
      sectionSubtitle: 'Codificado por colores para no pasar nada por alto. Dedica 30 segundos antes de actualizar.',
      bannerHeadline: 'Prototipo creado con IA — Sin auditoría de código y bajo tu propio riesgo',
      bannerBody:
        'Fue creado con Antigravity AI sin conocimientos especializados ni lectura del código real, y solo tiene unas pocas horas de pruebas. Nunca asumas que está libre de fallos: empieza siempre al volumen mínimo.',
      cards: {
        hearing: {
          label: 'CRÍTICO · PELIGRO',
          title: 'Protege tus oídos, niños y mascotas',
          points: [
            'Los filtros modificados generan una presión sonora muy elevada, peligrosa en sistemas PA fuertes o saturados.',
            'Un cuelgue o desbordamiento de hardware puede emitir ruido al máximo volumen y dañar permanentemente tu audición, la de personas cercanas, niños o mascotas.',
            'Empieza siempre con el volumen al mínimo y súbelo poco a poco.',
          ],
        },
        prototype: {
          label: 'REGLA DE USO · PRECAUCIÓN',
          title: 'Solo 10 días de vida — Pruebas en casa a volumen bajo',
          points: [
            'Un CFW maduro requiere idealmente más de 100 horas de uso real; este prototipo solo tiene unas horas.',
            'NO lo uses todavía en clubes, eventos públicos ni equipos de gran potencia.',
            'Espera al menos 3 meses a que lleguen reportes de todo el mundo antes de usarlo en fiestas caseras o bares pequeños.',
          ],
        },
        headphone: {
          label: 'DEFENSA AUDITIVA · CONSEJO',
          title: 'Reduce los graves de auriculares a -10 dB',
          pathLabel: 'Ruta en el menú del mixer',
          pathValue: 'Utility → Audio → Head[Phones] → 4 giros a la derecha → Low -10 dB',
          points: [
            'Usar estos filtros a alto volumen con auriculares agota rápidamente la resistencia semanal de tus oídos.',
            'Monitorea a menor volumen y baja los graves de Head[Phones] a -10 dB como precaución extra (no es una garantía total).',
          ],
        },
        efxQuirks: {
          label: 'COMPORTAMIENTO · EFX',
          title: 'Precaución especial en Versiones A y C',
          points: [
            'Fenómenos observados durante el desarrollo de versiones anteriores: bloqueos poco frecuentes al cambiar EFX, medidor Master clavado al máximo, pérdida ocasional de ajustes (Beat Breaker / Headphone EQ / USB) tras varias horas apagado y chasquidos en Ping-Pong Delay.',
            'La Versión B mantiene el motor EFX 100% original sin modificar (aunque filtros y Auto-BPM sí están modificados, así que tampoco ofrece garantía).',
          ],
        },
      },
      macCreditTitle: 'Código USB para Mac y gracias a whatmeansgithub',
      macCreditBody:
        'Probado en Windows 11 Home — no tengo Mac, así que la compatibilidad Mac UAC 2.0 integra el generoso código USB de whatmeansgithub para DN-X1700 / DN-X1600 / DN-X600 (PC mantiene ASIO oficial y Mac funciona sin drivers). Sin tu trabajo nunca me habría atrevido a intentarlo. ¡Los reportes de usuarios Mac son bienvenidos!',
      macCreditLink: 'whatmeansgithub en GitHub',
    },
    patcher: {
      sectionTitle: 'Parcheador de firmware en navegador',
      sectionSubtitle: 'No alojamos ROMs con derechos de autor. Arrastra tu archivo oficial de Denon y parchéalo localmente.',
      noRomNotice: 'Tus archivos nunca salen de tu equipo: descompresión ZIP, SHA-256 y parcheo 100% locales en JavaScript.',
      step1Label: 'PASO 01',
      step1Title: 'Descarga el firmware oficial Denon DN-X1600 v2000',
      step1Desc:
        'Descarga el paquete oficial v2000 (.zip o .bin extraído) desde la página oficial de soporte de Denon DJ (Legacy Products → DN-X1600).',
      step1Btn: 'Descargas oficiales de Denon DJ',
      step1RefLink: 'Referencia: whatmeansgithub DN-X1600',
      step2Label: 'PASO 02',
      step2Title: 'Elige la variante CFW',
      step3Label: 'PASO 03',
      step3Title: 'Arrastra el .zip o .bin oficial para generar tu CFW',
      dropHint: 'Arrastra aquí el .zip o .bin oficial DN-X1600 v2000',
      dropSubhint: 'Acepta el .zip directo (descompresión automática en JS, verificación SHA-256 y checksum 32-bit LE)',
      selectFileBtn: 'Elegir archivo',
      patchStatusReady: 'Definiciones de parche cargadas (v3.4 A / B / C listas)',
      patchStatusMissing: 'JSON de parches aún no cargado (genéralo abajo o cárgalo manualmente)',
      patchLoadManualBtn: 'Cargar patches_v34.json',
      patchOpenStudioHint: 'O genera un nuevo JSON en la herramienta oculta al final de la página',
      steps: {
        read: 'Leyendo archivo',
        unzip: 'Extrayendo ZIP',
        verifyBase: 'Verificando v2000',
        applyDiff: 'Aplicando parche',
        verifyOutput: 'Verificando SHA-256',
      },
      resultReadyTitle: '¡Parcheado y verificado bit a bit!',
      resultDownloadBtn: 'Descargar .BIN parcheado',
      resultFileName: 'Archivo de salida',
      resultSha256: 'SHA-256 de salida',
      resultChecksum: 'Checksum 32-bit LE',
      resultMatched: '100% idéntico al SHA-256 oficial publicado',
      resultCustomMatch: '100% verificado con el manifiesto cargado',
      resetBtn: 'Parchear otro archivo',
      errors: {
        noPatchData:
          'patches_v34.json aún no está cargado. Colócalo en public/, usa el botón superior o créalo en el generador oculto al final de la página.',
        zipNoBin: 'No se encontró ningún .bin de DN-X1600 dentro del ZIP. Verifica que sea el paquete oficial v2000.',
        baseMismatch: 'El SHA-256 de entrada no coincide con la ROM oficial DN-X1600 v2000.',
        sizeMismatch: 'El tamaño en bytes no coincide con la ROM oficial v2000.',
        outputMismatch: 'El SHA-256 resultante no coincide con el esperado.',
        generic: 'Error al parchear. Comprueba el formato del archivo.',
      },
    },
    filters: {
      sectionTitle: '24 variaciones de filtro',
      sectionSubtitle: '12 caracteres × modos Normal e Isolator. Sin restricciones al combinarlos con los efectos.',
      menuPathLabel: 'Ruta en el mixer',
      menuPathValue: 'Utility → Audio → ParaSet',
      normalTab: 'Normal (12)',
      isolatorTab: 'Isolator (12 · sufijo i)',
      normalSummary: 'Ganancia de banco relativa al FW oficial (V_NormBoost = -0.04500f; barrido continuo XONE desde bypass a las 7h). Mantiene continuidad musical sin cortar al silencio total en los extremos.',
      isolatorSummary:
        'Ganancia de banco relativa al FW oficial (V_IsoBoost = -0.04250f; protección de medios V_MidDGuard = 0.022f). Mantiene cuerpo hasta las 16:40 con presión controlada y se desvanece suavemente al silencio en los últimos 8 pasos (16:40–17:00) con curva en S. Permite i+i.',
      favoriteTag: 'Favoritos del autor (～\'ω\'　)～',
      favoriteNote: 'Mis favoritos son ACID y TUBE — ¡descubre el tuyo!',
      spiritTitle: 'Como un manual de 8 bits: deja que tus oídos decidan',
      spiritBody:
        'Como no pude implementar edición individual por usuario, incluí los 12 caracteres más deseados en Normal e Isolator. Como los viejos manuales de 8 bits, aquí solo dejo pistas para que descubras el resto escuchando.',
      tuningTitle: 'Notas de ajuste de filtros v3.4 (extracto)',
      tuningLead: 'Un trabajo hecho con cariño junto a Antigravity, afinado para el tacto del potenciómetro.',
      tuningItems: [
        {
          id: 'ISO',
          name: 'Los 12 Isolators (...i)',
          desc: 'Calibrado respecto al FW oficial (V_IsoBoost = -0.04250f, V_MidDGuard = 0.022f), manteniendo cuerpo hasta 16:40 y caída en curva S (u²(3-2u)) en los últimos 8 pasos hasta 17:00.',
        },
        {
          id: 'DF303',
          name: 'DF303 / DF303 i',
          desc: 'Reconstruido por completo en un especialista de bajos gruesos en medios-graves (doble pico 14% + pulso grave).',
        },
        {
          id: 'PCDJ',
          name: 'PCDJ / PCDJ i',
          desc: 'Rediseñado con barrido húmedo y con cuerpo estilo Traktor de extremo a extremo.',
        },
        {
          id: 'TUBE',
          name: 'TUBE / TUBE i',
          desc: 'Reforzado con armónicos intensos y saturación firme estilo válvula.',
        },
        {
          id: 'DJM-V',
          name: 'DJM-V / DJM-V i',
          desc: 'Curva progresiva estilo Pioneer continua desde 19:05 hasta 17:00.',
        },
        {
          id: 'XONE',
          name: 'XONE1 · XONE2 / ACID · ECSTSY',
          desc: 'XONE2 ofrece pegada equilibrada; XONE1 mantiene su base fría y sin fatiga (14% stagger). ACID y ECSTSY conservan su esencia con la ganancia Isolator calibrada respecto al FW oficial.',
        },
      ],
    },
    versions: {
      sectionTitle: 'Comparativa de versiones y SHA-256 oficial',
      sectionSubtitle: 'Elige entre A, B o C según tu nivel de prudencia.',
      commonTitle: 'Incluido en todas las versiones (A / B / C)',
      commonFeatures: [
        '24 variaciones de filtro (12 caracteres × Normal / Isolator)',
        'Contador Auto-BPM de alta precisión mejorado',
        'Código USB UAC 2.0 para Mac de whatmeansgithub',
      ],
      commonLevels: 'Ganancia relativa al FW oficial: Normal -0.04500f · Isolator -0.04250f · MidGuard +0.022f',
      tableHeaders: {
        variant: 'Versión',
        summary: 'Descripción',
        fpu: 'Overdrive FPU orden 7',
        efx: 'Motor EFX',
        caution: 'Nivel de riesgo',
      },
      variants: {
        A: {
          title: 'Version A — Full',
          shortTag: 'Completa · Más experimental',
          summary: 'Todas las mejoras de filtros, overdrive FPU de 7.º orden y sección EFX modificada.',
          configLine: '24 Filtros + Overdrive FPU + EFX modificado + Auto-BPM',
          fpuLabel: 'ON (Completo)',
          efxLabel: 'Modificado (Cuidado)',
          cautionLabel: 'Máxima precaución',
        },
        B: {
          title: 'Version B — Stock EFX',
          shortTag: 'EFX 100% original · Más conservadora',
          summary: 'Todas las mejoras de filtros y overdrive FPU, pero con el motor EFX totalmente original.',
          configLine: '24 Filtros + Overdrive FPU + EFX 100% original + Auto-BPM',
          fpuLabel: 'ON (Completo)',
          efxLabel: '100% original',
          cautionLabel: 'Más segura en EFX',
        },
        C: {
          title: 'Version C — Reduced FPU',
          shortTag: 'FPU OFF + EFX modificado',
          summary: 'Todos los filtros sin overdrive FPU de 7.º orden para aligerar el cálculo, más EFX modificado.',
          configLine: '24 Filtros (FPU OFF) + EFX modificado + Auto-BPM',
          fpuLabel: 'OFF (Carga reducida)',
          efxLabel: 'Modificado (Cuidado)',
          cautionLabel: 'Filtro conservador',
        },
      },
      copyHash: 'Copiar SHA-256',
      copiedHash: 'Copiado',
      noteB: 'Empieza por la Versión B si deseas evitar riesgos en el motor EFX.',
      noteC: 'Elige la Versión C si prefieres un procesado de filtros más ligero.',
      noteAll: 'Nota: Incluso la Versión B modifica filtros y Auto-BPM; ninguna versión garantiza ausencia total de fallos.',
    },
    board: {
      sectionTitle: 'Tablón de pruebas y seguridad',
      sectionSubtitle:
        'Comparte tu puntuación en estrellas, versión (A/B/C), sensación de seguridad y filtro favorito — ¡los emojis son bienvenidos! ٩(๑❛ᴗ❛๑)۶',
      statsTotal: 'Reportes',
      statsAvg: 'Media',
      statsSafe: 'Estables',
      formTitle: 'Enviar reporte de prueba',
      identityModeLabel: 'Identidad al publicar',
      anonOption: 'Publicar anónimamente',
      namedOption: 'Mostrar mi cuenta / alias',
      handlePlaceholder: 'Nombre DJ, GitHub, Reddit o X (máx. 40 caracteres)',
      googleFillBtn: 'Rellenar con Google (permite borrar tu post)',
      googleSignedInAs: 'Conectado como:',
      googleSignOutBtn: 'Salir',
      versionLabel: 'Versión probada',
      ratingLabel: 'Valoración',
      safetyLabel: 'Impresión de seguridad',
      safetyOptions: {
        safe: 'Estable y sin problemas',
        minor_issue: 'Fallo menor o detalle raro',
        danger_crash: 'Cuelgue o alerta de ruido fuerte',
      },
      filterLabel: 'Filtro favorito (opcional)',
      filterNone: 'Aún explorando / Ninguno',
      platformLabel: 'Sistema operativo',
      commentLabel: 'Experiencia, horas de prueba y notas (emojis OK)',
      commentPlaceholder: 'Ej: Probé v3.4B en casa a volumen bajo durante 2 horas — ACID i suena brutal 🎧',
      emojiHint: 'Insertar emoji rápido:',
      submitBtn: 'Publicar reporte',
      submittingBtn: 'Enviando...',
      submitSuccess: '¡Reporte publicado! Muchas gracias por ayudar a la comunidad 🙏',
      submitError: 'No se pudo enviar. Revisa los campos e inténtalo de nuevo.',
      filterAllVersions: 'Todas',
      filterAllSafety: 'Todos',
      emptyList: 'Aún no hay reportes. ¡Sé el primero en compartir tu prueba!',
      loadingList: 'Cargando reportes...',
      deleteBtn: 'Eliminar',
      anonymousBadge: 'Tester anónimo',
      verifiedBadge: 'Verificado',
    },
    easterEgg: {
      triggerText: 'SERVICE MODE · <<HACK OR NOTHING>>',
      triggerHint: 'Extra oculto al fondo del rack para entusiastas',
      closeBtn: 'Cerrar consola',
      title: 'Sala secreta — Comparador de 2 archivos y generador JSON',
      subtitle:
        '¡Buen ojo! Compara localmente tu .bin original v2000 con tus .bin modificados (A/B/C) para generar patches_v34.json y probarlo al instante arriba.',
      stepBase: '1. ROM oficial original (base_vanilla.bin)',
      stepBaseHint: 'Selecciona tu .bin oficial DN-X1600 v2000 sin modificar',
      stepVariants: '2. ROMs CFW modificadas (A / B / C)',
      stepVariantsHint: 'Selecciona uno o varios archivos .bin modificados',
      generateBtn: 'Comparar bytes y crear JSON',
      generatingBtn: 'Comparando binarios y calculando SHA-256...',
      downloadJsonBtn: 'Descargar patches_v34.json',
      downloadJsBtn: 'Descargar patches_v34.js (local file://)',
      hotLoadBtn: 'Cargar arriba para probar ahora',
      hotLoadedBadge: '¡Cargado en el parcheador!',
      summaryTitle: 'Resumen de diferencias',
      changedBytesLabel: 'Bytes modificados',
      chunksLabel: 'Bloques diff',
      checksumLabel: 'Checksum 32-bit LE',
      baseHashLabel: 'SHA-256 base oficial',
      deployGuide: 'Guarda patches_v34.json en la carpeta public/ de tu repositorio GitHub Pages para cargarlo automáticamente.',
    },
    footer: {
      respectLine: 'Dedicado a los ingenieros del Denon DN-X1600 de hace 16 años, a whatmeansgithub y a los exploradores del hardware.',
      disclaimerLine: 'Denon DJ y DN-X1600 son marcas de sus titulares. Este sitio no aloja ni redistribuye firmware oficial.',
      closingMotto: 'Experimenta con cuidado y, sobre todo, protege tus oídos. HACK OR NOTHING.',
    },
  },

  de: {
    meta: { langName: 'Deutsch', dateLocale: 'de-DE' },
    nav: {
      brand: 'DN-X1600 CFW',
      safety: 'Sicherheit',
      patcher: 'Patcher',
      filters: '24 Filter',
      versions: 'Versionen',
      board: 'Test-Board',
    },
    hero: {
      vfdLine1: '<<HACK OR NOTHING>> v3.4',
      vfdLine2: 'DENON DN-X1600 · 24 FILTERS · AUTO-BPM · MAC USB',
      headline: 'Entdecke den 16 Jahre alten Denon DN-X1600 mit deinen eigenen Ohren neu.',
      subline:
        'Voller Respekt vor dem DJM — reden wir augenzwinkernd über eine moderne Welt, die 2.000 Dollar für einen DJ-Mixer verlangt (～\'ω\'　)～',
      aiDisclosureTitle: 'Offener Hinweis — Mit Antigravity AI erstellt, Code nicht gelesen',
      aiDisclosureBody:
        'Diese Firmware wurde mit Antigravity AI erstellt. Ich habe den eigentlichen Code nicht selbst gelesen und besitze kein Fachwissen in der Firmware-Entwicklung. Bitte ausschließlich als Experiment auf eigenes Risiko nutzen.',
      tributeLead:
        'Mit herzlichem Respekt an die Denon-Ingenieure vor 16 Jahren und an whatmeansgithub.',
      tributeBody:
        'Patche deine offizielle Denon-v2000-Firmware komplett lokal im Browser für 24 Filter-Charaktere, präziseren Auto-BPM-Zähler und Mac UAC 2.0 USB-Audio.',
      primaryCta: 'Browser-Patcher öffnen',
      secondaryCta: 'Zuerst Sicherheit lesen',
      stats: {
        filtersLabel: 'Filter gesamt',
        filtersValue: '24 (12 × 2)',
        buildsLabel: 'Builds',
        buildsValue: 'v3.4 A / B / C',
        statusLabel: 'Prototyp-Alter',
        statusValue: '10 Tage · Beta',
        usbLabel: 'USB-Audio',
        usbValue: 'PC ASIO / Mac UAC2',
      },
    },
    safety: {
      sectionTitle: 'Bitte zuerst lesen — Sicherheitsleitfaden',
      sectionSubtitle: 'Farblich strukturiert für schnelles Erfassen. Nimm dir vor dem Flashen 30 Sekunden Zeit.',
      bannerHeadline: 'KI-erstellter Prototyp — Kein Code-Audit & absolut auf eigenes Risiko',
      bannerBody:
        'Mit Antigravity AI ohne Fachwissen und ohne Prüfung des eigentlichen Codes erstellt; bisher nur wenige Stunden getestet. Gehe niemals von Fehlerfreiheit aus — starte immer mit minimaler Lautstärke.',
      cards: {
        hearing: {
          label: 'KRITISCH · GEFAHR',
          title: 'Schütze dein Gehör, Kinder und Haustiere',
          points: [
            'Modifizierte Filter können sehr hohen Schalldruck erzeugen — gefährlich an lauten oder übersteuerten PA-Anlagen.',
            'Bei einem Absturz oder Hardware-Überlauf droht plötzlicher Vollausschlag, der dein Gehör sowie das von Umstehenden, Kindern und Haustieren dauerhaft schädigen kann.',
            'Immer bei minimaler Lautstärke beginnen und behutsam steigern.',
          ],
        },
        prototype: {
          label: 'NUTZUNGSREGEL · VORSICHT',
          title: 'Erst 10 Tage alt — Nur leise Tests zu Hause',
          points: [
            'Reife CFW braucht idealerweise 100+ Teststunden; dieser Prototyp hat erst wenige Stunden hinter sich.',
            'Derzeit NICHT in Clubs, auf öffentlichen Events oder großen Anlagen einsetzen.',
            'Warte mindestens 3 Monate auf weltweite Bug-Meldungen, bevor du Home-Partys oder kleine Bars erwägst.',
          ],
        },
        headphone: {
          label: 'GEHÖRSCHUTZ · TIPP',
          title: 'Kopfhörer-Bass um -10 dB absenken',
          pathLabel: 'Mixer-Menüpfad',
          pathValue: 'Utility → Audio → Head[Phones] → 4 Klicks rechts → Low -10 dB',
          points: [
            'Hohe Lautstärke mit diesen Filtern im Kopfhörer erschöpft dein Gehör sehr schnell.',
            'Leiser abhören und Head[Phones] Low auf -10 dB senken ist eine kluge zusätzliche Vorsichtsmaßnahme (keine Garantie).',
          ],
        },
        efxQuirks: {
          label: 'BEKANNTE PHÄNOMENE · EFX',
          title: 'Besondere Vorsicht bei Version A und C',
          points: [
            'In früheren Entwicklungsversionen beobachtete Phänomene: seltene Abstürze beim EFX-Wechsel, am Maximum hängendes Master-Meter, gelegentlicher Verlust gespeicherter Einstellungen (Beat Breaker / Headphone EQ / USB) nach stundenlangem Ausschalten sowie Knackgeräusche beim Ping-Pong Delay.',
            'Version B lässt die EFX-Sektion 100% original (Filter und Auto-BPM sind dennoch modifiziert, daher auch bei B keine Garantie).',
          ],
        },
      },
      macCreditTitle: 'Mac-USB-Code & großer Dank an whatmeansgithub',
      macCreditBody:
        'Getestet unter Windows 11 Home — ich besitze keinen Mac, daher basiert Mac UAC 2.0 auf dem großzügigen USB-Code von whatmeansgithub für DN-X1700 / DN-X1600 / DN-X600 (PC bleibt ASIO-kompatibel, Mac läuft treiberlos). Ohne dich hätte ich dieses Projekt nie gewagt. Mac-Testberichte sind herzlich willkommen!',
      macCreditLink: 'whatmeansgithub auf GitHub',
    },
    patcher: {
      sectionTitle: 'Client-seitiger Firmware-Patcher',
      sectionSubtitle: 'Keine geschützten ROMs auf diesem Server. Offizielle Denon-Datei ablegen und direkt im Browser patchen.',
      noRomNotice: 'Deine Dateien verlassen niemals deinen Computer — Entpacken, SHA-256 und Patchen laufen zu 100% lokal.',
      step1Label: 'SCHRITT 01',
      step1Title: 'Offizielle Denon DN-X1600 v2000 Firmware laden',
      step1Desc:
        'Lade das offizielle v2000-Paket (.zip oder entpackte .bin) von der Denon DJ Support-Seite (Legacy Products → DN-X1600).',
      step1Btn: 'Offizielle Denon DJ Downloads',
      step1RefLink: 'Referenz: whatmeansgithub DN-X1600',
      step2Label: 'SCHRITT 02',
      step2Title: 'CFW-Variante auswählen',
      step3Label: 'SCHRITT 03',
      step3Title: 'Offizielle .zip oder .bin ablegen & patchen',
      dropHint: 'Offizielle DN-X1600 v2000 .zip oder .bin hierher ziehen',
      dropSubhint: 'Akzeptiert .zip direkt (reines JS-Unzip, SHA-256 & 32-bit LE Checksum-Prüfung)',
      selectFileBtn: 'Datei wählen',
      patchStatusReady: 'Patch-Definitionen geladen (v3.4 A / B / C bereit)',
      patchStatusMissing: 'Patch-JSON noch nicht geladen (unten erzeugen oder manuell laden)',
      patchLoadManualBtn: 'patches_v34.json laden',
      patchOpenStudioHint: 'Oder unten im versteckten 2-Datei-Diff-Tool neu erstellen',
      steps: {
        read: 'Datei lesen',
        unzip: 'ZIP entpacken',
        verifyBase: 'v2000 prüfen',
        applyDiff: 'Patch anwenden',
        verifyOutput: 'SHA-256 prüfen',
      },
      resultReadyTitle: 'Gepatcht & bitgenau verifiziert!',
      resultDownloadBtn: 'Gepatchte .BIN herunterladen',
      resultFileName: 'Ausgabedatei',
      resultSha256: 'Ausgabe-SHA-256',
      resultChecksum: '32-bit LE Prüfsumme',
      resultMatched: '100% bit-identisch mit offiziellem SHA-256',
      resultCustomMatch: '100% mit geladenem Patch-Manifest abgeglichen',
      resetBtn: 'Weitere Datei patchen',
      errors: {
        noPatchData:
          'patches_v34.json ist noch nicht geladen. Lege sie in public/ ab, lade sie oben oder erzeuge sie im versteckten Diff-Tool ganz unten.',
        zipNoBin: 'Keine DN-X1600 .bin-Datei im ZIP gefunden. Bitte offizielles v2000-Archiv prüfen.',
        baseMismatch: 'Eingabe-SHA-256 stimmt nicht mit der offiziellen DN-X1600 v2000 ROM überein.',
        sizeMismatch: 'Dateigröße passt nicht zur erwarteten v2000-ROM.',
        outputMismatch: 'Ausgabe-SHA-256 weicht vom Sollwert ab.',
        generic: 'Patchen fehlgeschlagen. Bitte Dateiformat prüfen.',
      },
    },
    filters: {
      sectionTitle: '24 Filter-Variationen',
      sectionSubtitle: '12 Charaktere × Normal & Isolator. Frei kombinierbar mit allen Mixer-Effekten.',
      menuPathLabel: 'Mixer-Menüpfad',
      menuPathValue: 'Utility → Audio → ParaSet',
      normalTab: 'Normal (12)',
      isolatorTab: 'Isolator (12 · Endung i)',
      normalSummary: 'Bank-Gain relativ zur Original-FW (V_NormBoost = -0.04500f; XONE-Sweep ab 7-Uhr-Bypass statt 12-Uhr-Split). Musikalische Kontinuität ohne harten Total-Cut am Anschlag.',
      isolatorSummary:
        'Bank-Gain relativ zur Original-FW (V_IsoBoost = -0.04250f; Mitten-Guard V_MidDGuard = 0.022f). Angenehm gezügelter Druck bis 16:40, danach sanfter S-Kurven-Fade zur Stille in den letzten 8 Schritten (16:40–17:00). Unterstützt i+i.',
      favoriteTag: 'Favoriten des Autors (～\'ω\'　)～',
      favoriteNote: 'Meine Favoriten sind ACID und TUBE — finde deinen eigenen Favoriten!',
      spiritTitle: 'Wie ein 8-Bit-Handbuch: Entdecke den Rest mit deinen Ohren',
      spiritBody:
        'Statt individueller User-Presets stecken alle 12 beliebten Charaktere in Normal und Isolator. Wie früher bei 8-Bit-Handbüchern verraten wir nur das Nötigste — der Rest gehört deinem Gehör.',
      tuningTitle: 'v3.4 Filter-Tuning-Notizen (Auszug)',
      tuningLead: 'Gemeinsam mit Antigravity für direktes Drehgefühl und Präsenz abgestimmt.',
      tuningItems: [
        {
          id: 'ISO',
          name: 'Alle 12 Isolatoren (...i)',
          desc: 'Relativ zur Original-FW abgestimmt (V_IsoBoost = -0.04250f, V_MidDGuard = 0.022f) — voller Körper bis 16:40 und feine S-Kurve (u²(3-2u)) in den letzten 8 Schritten bis 17:00.',
        },
        {
          id: 'DF303',
          name: 'DF303 / DF303 i',
          desc: 'Komplett neu aufgebaut als druckvoller Tiefmitten-Bassline-Spezialist (14% Twin-Peak + Pulsbetonung).',
        },
        {
          id: 'PCDJ',
          name: 'PCDJ / PCDJ i',
          desc: 'Satter, lebendiger Traktor-inspirierter Sweep von Anschlag zu Anschlag.',
        },
        {
          id: 'TUBE',
          name: 'TUBE / TUBE i',
          desc: 'Verstärkte Obertöne und kerniger, markanter Röhren-Drive.',
        },
        {
          id: 'DJM-V',
          name: 'DJM-V / DJM-V i',
          desc: 'Durchgehende progressive Kurve im Pioneer-Stil von 19:05 bis 17:00.',
        },
        {
          id: 'XONE',
          name: 'XONE1 · XONE2 / ACID · ECSTSY',
          desc: 'XONE2 mit weicher Balance & Druck; XONE1 kühl und ermüdungsfrei (14% Stagger). ACID & ECSTSY behalten ihren Charakter mit dem auf Original-FW bezogenen Isolator-Pegel.',
        },
      ],
    },
    versions: {
      sectionTitle: 'Versionsvergleich & offizielle SHA-256',
      sectionSubtitle: 'Wähle A, B oder C passend zu deiner Risikobereitschaft.',
      commonTitle: 'In allen Versionen enthalten (A / B / C)',
      commonFeatures: [
        'Alle 24 Filter-Variationen (12 Charaktere × Normal / Isolator)',
        'Verbesserter Hochpräzisions-Auto-BPM-Zähler',
        'whatmeansgithub Mac UAC 2.0 USB-Audio-Code',
      ],
      commonLevels: 'Bank-Gain vs. Original-FW: Normal -0.04500f · Isolator -0.04250f · MidGuard +0.022f',
      tableHeaders: {
        variant: 'Version',
        summary: 'Inhalt',
        fpu: 'FPU-Overdrive (7. Grad)',
        efx: 'EFX-Engine',
        caution: 'Risiko',
      },
      variants: {
        A: {
          title: 'Version A — Full',
          shortTag: 'Vollumbau · Experimentellste',
          summary: 'Alle Filter-Mods, 7.-Grad-FPU-Overdrive und modifizierte EFX-Sektion.',
          configLine: '24 Filter + FPU-Overdrive + Mod-EFX + Auto-BPM',
          fpuLabel: 'AN (Voller Drive)',
          efxLabel: 'Modifiziert (Vorsicht)',
          cautionLabel: 'Höchste Vorsicht',
        },
        B: {
          title: 'Version B — Stock EFX',
          shortTag: '100% Original-EFX · Konservativste EFX',
          summary: 'Alle Filter-Mods und FPU-Overdrive, aber EFX-Sektion bleibt komplett unangetastet.',
          configLine: '24 Filter + FPU-Overdrive + 100% Original-EFX + Auto-BPM',
          fpuLabel: 'AN (Voller Drive)',
          efxLabel: '100% Original',
          cautionLabel: 'Sicherste EFX-Wahl',
        },
        C: {
          title: 'Version C — Reduced FPU',
          shortTag: 'FPU AUS + Mod-EFX',
          summary: 'Alle Filter-Mods ohne 7.-Grad-FPU-Overdrive für geringere Last, plus modifizierte EFX.',
          configLine: '24 Filter (FPU AUS) + Mod-EFX + Auto-BPM',
          fpuLabel: 'AUS (Reduzierte Last)',
          efxLabel: 'Modifiziert (Vorsicht)',
          cautionLabel: 'Konservative Filter',
        },
      },
      copyHash: 'SHA-256 kopieren',
      copiedHash: 'Kopiert',
      noteB: 'Starte mit Version B, wenn du EFX-Absturzrisiken vermeiden möchtest.',
      noteC: 'Wähle Version C für leichtere Filter-Berechnung ohne FPU-Overdrive.',
      noteAll: 'Hinweis: Auch Version B modifiziert Filter und Auto-BPM — keine Version ist garantiert fehlerfrei.',
    },
    board: {
      sectionTitle: 'Community-Test- & Sicherheits-Board',
      sectionSubtitle:
        'Teile deine Sternebewertung, getestete Version (A/B/C), Sicherheitsgefühl und Lieblingsfilter — Emojis willkommen ٩(๑❛ᴗ❛๑)۶',
      statsTotal: 'Berichte',
      statsAvg: 'Ø Sterne',
      statsSafe: 'Stabil',
      formTitle: 'Testbericht senden',
      identityModeLabel: 'Name / Identität',
      anonOption: 'Anonym posten',
      namedOption: 'Account / Namen zeigen',
      handlePlaceholder: 'DJ-Name, GitHub, Reddit oder X (max. 40 Zeichen)',
      googleFillBtn: 'Mit Google-Konto ausfüllen (inkl. Löschrecht)',
      googleSignedInAs: 'Angemeldet als:',
      googleSignOutBtn: 'Abmelden',
      versionLabel: 'Getestete Version',
      ratingLabel: 'Bewertung',
      safetyLabel: 'Sicherheitseindruck',
      safetyOptions: {
        safe: 'Stabil & unauffällig',
        minor_issue: 'Kleiner Bug / Auffälligkeit',
        danger_crash: 'Absturz / Lautstärke-Warnung',
      },
      filterLabel: 'Lieblingsfilter (optional)',
      filterNone: 'Noch am Testen / Keiner',
      platformLabel: 'Betriebssystem',
      commentLabel: 'Erfahrung, Laufzeit & Hinweise (Emojis OK)',
      commentPlaceholder: 'z.B. v3.4B 2 Stunden leise zu Hause getestet — ACID i klingt genial 🎧',
      emojiHint: 'Emoji einfügen:',
      submitBtn: 'Bericht veröffentlichen',
      submittingBtn: 'Wird gesendet...',
      submitSuccess: 'Bericht veröffentlicht! Vielen Dank für dein Feedback 🙏',
      submitError: 'Senden fehlgeschlagen. Bitte Eingaben prüfen.',
      filterAllVersions: 'Alle',
      filterAllSafety: 'Alle',
      emptyList: 'Noch keine Berichte — teile als Erste/r deine Erfahrungen!',
      loadingList: 'Berichte werden geladen...',
      deleteBtn: 'Löschen',
      anonymousBadge: 'Anonymer Tester',
      verifiedBadge: 'Verifiziert',
    },
    easterEgg: {
      triggerText: 'SERVICE MODE · <<HACK OR NOTHING>>',
      triggerHint: 'Verstecktes Extra ganz unten für Hardware-Fans',
      closeBtn: 'Konsole schließen',
      title: 'Geheimer Entwicklerraum — 2-Datei-Diff & Patch-JSON-Builder',
      subtitle:
        'Stark gefunden! Vergleiche lokal deine originale v2000-.bin mit modifizierten A/B/C-.bin-Dateien, exportiere patches_v34.json und lade sie direkt in den Patcher oben.',
      stepBase: '1. Offizielle Basis-ROM (base_vanilla.bin)',
      stepBaseHint: 'Unveränderte Denon DN-X1600 v2000 .bin wählen',
      stepVariants: '2. Modifizierte CFW-ROMs (A / B / C)',
      stepVariantsHint: 'Eine oder mehrere modifizierte .bin-Dateien wählen',
      generateBtn: 'Bytes vergleichen & JSON erzeugen',
      generatingBtn: 'Vergleiche Binaries & berechne SHA-256...',
      downloadJsonBtn: 'patches_v34.json speichern',
      downloadJsBtn: 'patches_v34.js speichern (file://)',
      hotLoadBtn: 'Direkt oben im Patcher testen',
      hotLoadedBadge: 'Im Patcher geladen!',
      summaryTitle: 'Diff-Ergebnis',
      changedBytesLabel: 'Geänderte Bytes',
      chunksLabel: 'Diff-Chunks',
      checksumLabel: '32-bit LE Prüfsumme',
      baseHashLabel: 'Basis-ROM SHA-256',
      deployGuide: 'Lege patches_v34.json im Ordner public/ deines GitHub-Pages-Repos ab für automatisches Laden.',
    },
    footer: {
      respectLine: 'Gewidmet den Denon-DN-X1600-Ingenieuren vor 16 Jahren, whatmeansgithub und Hardware-Entdeckern weltweit.',
      disclaimerLine: 'Denon DJ und DN-X1600 sind Marken ihrer jeweiligen Eigentümer. Hier wird keine offizielle Firmware gehostet.',
      closingMotto: 'Experimentiere umsichtig und schütze vor allem dein Gehör. HACK OR NOTHING.',
    },
  },

  fr: {
    meta: { langName: 'Français', dateLocale: 'fr-FR' },
    nav: {
      brand: 'DN-X1600 CFW',
      safety: 'Sécurité',
      patcher: 'Patcheur',
      filters: '24 Filtres',
      versions: 'Versions',
      board: 'Forum',
    },
    hero: {
      vfdLine1: '<<HACK OR NOTHING>> v3.4',
      vfdLine2: 'DENON DN-X1600 · 24 FILTERS · AUTO-BPM · MAC USB',
      headline: 'Redécouvrez la Denon DN-X1600 vieille de 16 ans avec vos propres oreilles.',
      subline:
        'Tout le respect dû à la DJM — parlons avec humour d’une société moderne qui demande 2 000 $ pour une table DJ (～\'ω\'　)～',
      aiDisclosureTitle: 'Transparence — Créé avec Antigravity AI sans lire le code',
      aiDisclosureBody:
        'Ce firmware a été créé avec Antigravity AI. Je n’ai pas lu le code réel moi-même et je n’ai aucune expertise technique en firmware. Traitez-le strictement comme une expérience à vos propres risques.',
      tributeLead:
        'Avec un profond respect pour les ingénieurs Denon d’il y a 16 ans et pour whatmeansgithub.',
      tributeBody:
        'Patchez votre firmware officiel Denon v2000 directement dans votre navigateur : 24 filtres, Auto-BPM haute précision et audio USB UAC 2.0 pour Mac.',
      primaryCta: 'Ouvrir le patcheur web',
      secondaryCta: 'Lire le guide sécurité',
      stats: {
        filtersLabel: 'Filtres totaux',
        filtersValue: '24 (12 × 2)',
        buildsLabel: 'Versions',
        buildsValue: 'v3.4 A / B / C',
        statusLabel: 'Âge du prototype',
        statusValue: '10 jours · Bêta',
        usbLabel: 'Audio USB',
        usbValue: 'PC ASIO / Mac UAC2',
      },
    },
    safety: {
      sectionTitle: 'À lire d’abord — Guide de sécurité',
      sectionSubtitle: 'Code couleur clair pour ne rien manquer. Prenez 30 secondes avant de flasher.',
      bannerHeadline: 'Prototype généré par IA — Aucun audit de code & strictement à vos risques',
      bannerBody:
        'Créé avec Antigravity AI sans expertise technique ni lecture du code réel, avec seulement quelques heures d’essai. Ne présumez jamais l’absence de bug : commencez toujours au volume minimal.',
      cards: {
        hearing: {
          label: 'CRITIQUE · DANGER',
          title: 'Protégez vos oreilles, vos enfants et vos animaux',
          points: [
            'Les filtres modifiés produisent une très forte pression acoustique, dangereuse sur une sono puissante ou saturée.',
            'Un plantage ou dépassement matériel peut émettre un bruit soudain à plein volume pouvant léser définitivement votre audition, celle de vos proches, enfants ou animaux.',
            'Commencez toujours au volume minimal et montez progressivement.',
          ],
        },
        prototype: {
          label: 'RÈGLE D’USAGE · PRUDENCE',
          title: 'Âgé de 10 jours — Tests calmes à la maison uniquement',
          points: [
            'Un CFW mûr nécessite idéalement 100+ heures de test ; ce prototype n’a que quelques heures.',
            'NE l’utilisez PAS en club, lieu public ou sur gros système sonore.',
            'Attendez au moins 3 mois de retours mondiaux sans bug grave avant d’envisager une soirée maison ou un petit bar.',
          ],
        },
        headphone: {
          label: 'DÉFENSE AUDITIVE · ASTUCE',
          title: 'Baissez les graves du casque à -10 dB',
          pathLabel: 'Menu de la table',
          pathValue: 'Utility → Audio → Head[Phones] → 4 crans à droite → Low -10 dB',
          points: [
            'Ces filtres à fort volume au casque épuisent très vite la fatigue auditive de la semaine.',
            'Écoutez moins fort que d’habitude et baissez les basses Head[Phones] à -10 dB en précaution supplémentaire (sans garantie absolue).',
          ],
        },
        efxQuirks: {
          label: 'COMPORTEMENTS · EFX',
          title: 'Prudence renforcée sur les versions A et C',
          points: [
            'Phénomènes observés lors du développement de versions antérieures : rares plantages au changement d’EFX, vumètre Master bloqué au maximum, perte occasionnelle de réglages (Beat Breaker / Headphone EQ / USB) après plusieurs heures hors tension et clics sur le Ping-Pong Delay.',
            'La Version B conserve le moteur EFX 100% d’origine (mais filtres et Auto-BPM sont modifiés, donc sans garantie non plus).',
          ],
        },
      },
      macCreditTitle: 'USB Mac intégré & grand merci à whatmeansgithub',
      macCreditBody:
        'Testé sous Windows 11 Home — je ne possède pas de Mac, donc la compatibilité Mac UAC 2.0 repose sur le généreux code USB de whatmeansgithub pour DN-X1700 / DN-X1600 / DN-X600 (ASIO officiel sur PC, sans pilote sur Mac). Sans vous, je n’aurais jamais osé tenter ce projet. Vos retours sur Mac sont les bienvenus !',
      macCreditLink: 'whatmeansgithub sur GitHub',
    },
    patcher: {
      sectionTitle: 'Patcheur de firmware dans le navigateur',
      sectionSubtitle: 'Aucune ROM protégée hébergée ici. Déposez votre archive officielle Denon pour patcher localement.',
      noRomNotice: 'Vos fichiers ne quittent jamais votre ordinateur : extraction ZIP, SHA-256 et patch 100% locaux.',
      step1Label: 'ÉTAPE 01',
      step1Title: 'Téléchargez le firmware officiel Denon DN-X1600 v2000',
      step1Desc:
        'Récupérez le pack officiel v2000 (.zip ou .bin extrait) sur la page de téléchargements Denon DJ (Legacy Products → DN-X1600).',
      step1Btn: 'Téléchargements officiels Denon DJ',
      step1RefLink: 'Référence : whatmeansgithub DN-X1600',
      step2Label: 'ÉTAPE 02',
      step2Title: 'Choisissez votre variante CFW',
      step3Label: 'ÉTAPE 03',
      step3Title: 'Déposez le .zip ou .bin officiel pour générer le CFW',
      dropHint: 'Glissez-déposez le .zip ou .bin officiel DN-X1600 v2000 ici',
      dropSubhint: 'Accepte directement le .zip (décompression JS, SHA-256 et somme 32-bit LE)',
      selectFileBtn: 'Choisir un fichier',
      patchStatusReady: 'Définitions de patch chargées (v3.4 A / B / C prêtes)',
      patchStatusMissing: 'JSON de patch non chargé (générez-le en bas ou chargez-le manuellement)',
      patchLoadManualBtn: 'Charger patches_v34.json',
      patchOpenStudioHint: 'Ou créez un nouveau JSON via l’outil caché en bas de page',
      steps: {
        read: 'Lecture',
        unzip: 'Extraction ZIP',
        verifyBase: 'Vérif. v2000',
        applyDiff: 'Application patch',
        verifyOutput: 'Vérif. SHA-256',
      },
      resultReadyTitle: 'Patché et vérifié bit à bit !',
      resultDownloadBtn: 'Télécharger le .BIN patché',
      resultFileName: 'Fichier de sortie',
      resultSha256: 'SHA-256 de sortie',
      resultChecksum: 'Somme 32-bit LE',
      resultMatched: '100% identique au SHA-256 officiel publié',
      resultCustomMatch: '100% validé avec le manifeste chargé',
      resetBtn: 'Patcher un autre fichier',
      errors: {
        noPatchData:
          'patches_v34.json n’est pas encore chargé. Placez-le dans public/, utilisez le bouton ci-dessus ou générez-le dans l’outil caché en bas.',
        zipNoBin: 'Aucun fichier .bin DN-X1600 trouvé dans cette archive ZIP.',
        baseMismatch: 'Le SHA-256 d’entrée ne correspond pas à la ROM officielle DN-X1600 v2000.',
        sizeMismatch: 'La taille du fichier ne correspond pas à la ROM v2000.',
        outputMismatch: 'Le SHA-256 de sortie ne correspond pas à la valeur attendue.',
        generic: 'Échec du patch. Vérifiez le format de votre fichier.',
      },
    },
    filters: {
      sectionTitle: '24 variations de filtres',
      sectionSubtitle: '12 caractères × modes Normal et Isolator. Aucune restriction avec les effets intégrés.',
      menuPathLabel: 'Chemin dans le menu',
      menuPathValue: 'Utility → Audio → ParaSet',
      normalTab: 'Normal (12)',
      isolatorTab: 'Isolator (12 · suffixe i)',
      normalSummary: 'Gain de banque relatif au FW officiel (V_NormBoost = -0.04500f ; balayage continu XONE depuis 7h). Continuité musicale en bout de course sans coupure totale.',
      isolatorSummary:
        'Gain de banque relatif au FW officiel (V_IsoBoost = -0.04250f ; garde médium V_MidDGuard = 0.022f). Pression sonore maîtrisée jusqu’à 16:40 puis fondu en courbe S vers le silence sur les 8 derniers crans (16:40–17:00). Compatible i+i.',
      favoriteTag: 'Favoris de l’auteur (～\'ω\'　)～',
      favoriteNote: 'Mes préférés sont ACID et TUBE — découvrez le vôtre !',
      spiritTitle: 'L’esprit des manuels 8 bits : faites confiance à vos oreilles',
      spiritBody:
        'Faute de réglages personnalisés par utilisateur, nous avons offert 12 caractères riches en Normal et Isolator. Comme dans les manuels 8 bits, voici seulement quelques indices pour explorer par vous-même.',
      tuningTitle: 'Notes de réglage filtres v3.4 (extrait)',
      tuningLead: 'Façonné avec Antigravity pour la sensation sous les doigts et la présence.',
      tuningItems: [
        {
          id: 'ISO',
          name: 'Les 12 Isolators (...i)',
          desc: 'Calibré par rapport au FW officiel (V_IsoBoost = -0.04250f, V_MidDGuard = 0.022f) pour un confort d’écoute accru, tout en gardant le corps jusqu’à 16:40 et le fondu en courbe S (u²(3-2u)) sur les 8 derniers pas.',
        },
        {
          id: 'DF303',
          name: 'DF303 / DF303 i',
          desc: 'Entièrement repensé en spécialiste des basses épaisses en bas-médiums (double pic 14% + pulse).',
        },
        {
          id: 'PCDJ',
          name: 'PCDJ / PCDJ i',
          desc: 'Balayage humide et ample d’inspiration Traktor d’un bout à l’autre.',
        },
        {
          id: 'TUBE',
          name: 'TUBE / TUBE i',
          desc: 'Harmoniques riches et saturation franche de type lampe.',
        },
        {
          id: 'DJM-V',
          name: 'DJM-V / DJM-V i',
          desc: 'Courbe progressive continue style Pioneer de 19:05 à 17:00.',
        },
        {
          id: 'XONE',
          name: 'XONE1 · XONE2 / ACID · ECSTSY',
          desc: 'XONE2 offre un punch souple ; XONE1 reste frais et sans fatigue (14% stagger). ACID & ECSTSY conservent leur âme avec un niveau Isolator calibré sur le FW officiel.',
        },
      ],
    },
    versions: {
      sectionTitle: 'Comparaison des versions & SHA-256 officiels',
      sectionSubtitle: 'Choisissez A, B ou C selon votre niveau de prudence.',
      commonTitle: 'Inclus dans toutes les versions (A / B / C)',
      commonFeatures: [
        '24 variations de filtres (12 caractères × Normal / Isolator)',
        'Compteur Auto-BPM haute précision amélioré',
        'Intégration USB Mac UAC 2.0 de whatmeansgithub',
      ],
      commonLevels: 'Gain relatif au FW officiel : Normal -0.04500f · Isolator -0.04250f · MidGuard +0.022f',
      tableHeaders: {
        variant: 'Version',
        summary: 'Contenu',
        fpu: 'Overdrive FPU ordre 7',
        efx: 'Moteur EFX',
        caution: 'Prudence',
      },
      variants: {
        A: {
          title: 'Version A — Full',
          shortTag: 'Complète · Plus expérimentale',
          summary: 'Tous les filtres modifiés, overdrive FPU d’ordre 7 et section EFX modifiée.',
          configLine: '24 Filtres + Overdrive FPU + EFX modifié + Auto-BPM',
          fpuLabel: 'ON (Complet)',
          efxLabel: 'Modifié (Prudence)',
          cautionLabel: 'Prudence maximale',
        },
        B: {
          title: 'Version B — Stock EFX',
          shortTag: 'EFX 100% origine · Plus conservatrice',
          summary: 'Tous les filtres et overdrive FPU, avec le moteur EFX entièrement d’origine.',
          configLine: '24 Filtres + Overdrive FPU + EFX 100% origine + Auto-BPM',
          fpuLabel: 'ON (Complet)',
          efxLabel: '100% origine',
          cautionLabel: 'Plus sûre côté EFX',
        },
        C: {
          title: 'Version C — Reduced FPU',
          shortTag: 'FPU OFF + EFX modifié',
          summary: 'Tous les filtres sans overdrive FPU d’ordre 7 pour alléger le calcul, plus EFX modifié.',
          configLine: '24 Filtres (FPU OFF) + EFX modifié + Auto-BPM',
          fpuLabel: 'OFF (Charge réduite)',
          efxLabel: 'Modifié (Prudence)',
          cautionLabel: 'Filtre conservateur',
        },
      },
      copyHash: 'Copier SHA-256',
      copiedHash: 'Copié',
      noteB: 'Commencez par la Version B pour éviter tout risque lié aux EFX modifiés.',
      noteC: 'Choisissez la Version C pour un traitement filtre plus léger.',
      noteAll: 'Note : Même la Version B modifie les filtres et l’Auto-BPM ; aucune version n’est garantie sans bug.',
    },
    board: {
      sectionTitle: 'Tableau des retours & sécurité',
      sectionSubtitle:
        'Partagez vos étoiles, la version testée (A/B/C), votre ressenti sécurité et votre filtre préféré — emojis bienvenus ٩(๑❛ᴗ❛๑)۶',
      statsTotal: 'Retours',
      statsAvg: 'Note moy.',
      statsSafe: 'Stables',
      formTitle: 'Publier un rapport de test',
      identityModeLabel: 'Identité de publication',
      anonOption: 'Publier anonymement',
      namedOption: 'Afficher mon pseudo / compte',
      handlePlaceholder: 'Nom DJ, GitHub, Reddit ou X (40 car. max)',
      googleFillBtn: 'Remplir avec Google (active la suppression)',
      googleSignedInAs: 'Connecté :',
      googleSignOutBtn: 'Déconnexion',
      versionLabel: 'Version testée',
      ratingLabel: 'Note globale',
      safetyLabel: 'Ressenti sécurité',
      safetyOptions: {
        safe: 'Stable et fiable',
        minor_issue: 'Petit bug ou détail mineur',
        danger_crash: 'Plantage / Alerte bruit fort',
      },
      filterLabel: 'Filtre favori (optionnel)',
      filterNone: 'En exploration / Aucun',
      platformLabel: 'Système OS',
      commentLabel: 'Ressenti, durée de test & remarques (emojis OK)',
      commentPlaceholder: 'Ex : Testé v3.4B à bas volume 2h à la maison — ACID i est superbe 🎧',
      emojiHint: 'Insérer un emoji :',
      submitBtn: 'Publier le rapport',
      submittingBtn: 'Envoi...',
      submitSuccess: 'Rapport publié ! Merci infiniment pour votre retour 🙏',
      submitError: 'Échec de l’envoi. Vérifiez vos champs et réessayez.',
      filterAllVersions: 'Toutes',
      filterAllSafety: 'Tous',
      emptyList: 'Aucun rapport pour l’instant — soyez le premier à partager votre essai !',
      loadingList: 'Chargement des rapports...',
      deleteBtn: 'Supprimer',
      anonymousBadge: 'Testeur anonyme',
      verifiedBadge: 'Vérifié',
    },
    easterEgg: {
      triggerText: 'SERVICE MODE · <<HACK OR NOTHING>>',
      triggerHint: 'Bonus caché en bas du rack pour passionnés',
      closeBtn: 'Fermer la console',
      title: 'Atelier secret — Comparateur 2 fichiers & créateur JSON',
      subtitle:
        'Bien joué ! Comparez localement votre .bin officiel v2000 et vos .bin modifiés (A/B/C) pour générer patches_v34.json et tester immédiatement ci-dessus.',
      stepBase: '1. ROM de base officielle (base_vanilla.bin)',
      stepBaseHint: 'Sélectionnez votre .bin officiel DN-X1600 v2000 non modifié',
      stepVariants: '2. ROMs CFW modifiées (A / B / C)',
      stepVariantsHint: 'Sélectionnez un ou plusieurs .bin modifiés',
      generateBtn: 'Comparer les octets & générer le JSON',
      generatingBtn: 'Comparaison binaire & calcul SHA-256...',
      downloadJsonBtn: 'Télécharger patches_v34.json',
      downloadJsBtn: 'Télécharger patches_v34.js (local file://)',
      hotLoadBtn: 'Charger dans le patcheur ci-dessus',
      hotLoadedBadge: 'Chargé dans le patcheur !',
      summaryTitle: 'Résumé du diff',
      changedBytesLabel: 'Octets modifiés',
      chunksLabel: 'Blocs diff',
      checksumLabel: 'Somme 32-bit LE',
      baseHashLabel: 'SHA-256 base officielle',
      deployGuide: 'Placez patches_v34.json dans le dossier public/ de votre dépôt GitHub Pages pour le chargement automatique.',
    },
    footer: {
      respectLine: 'Dédié aux ingénieurs Denon DN-X1600 d’il y a 16 ans, à whatmeansgithub et aux explorateurs matériel.',
      disclaimerLine: 'Denon DJ et DN-X1600 appartiennent à leurs propriétaires respectifs. Aucun firmware officiel n’est hébergé ici.',
      closingMotto: 'Expérimentez prudemment et protégez avant tout votre audition. HACK OR NOTHING.',
    },
  },

  zh: {
    meta: { langName: '中文', dateLocale: 'zh-CN' },
    nav: {
      brand: 'DN-X1600 CFW',
      safety: '安全指南',
      patcher: '在线打补丁',
      filters: '24种滤波器',
      versions: '版本对比',
      board: '测试留言板',
    },
    hero: {
      vfdLine1: '<<HACK OR NOTHING>> v3.4',
      vfdLine2: 'DENON DN-X1600 · 24 FILTERS · AUTO-BPM · MAC USB',
      headline: '用你的双耳，重新发现 16 年前的经典 Denon DN-X1600。',
      subline:
        '怀着对 DJM 的敬意——顺便轻松聊聊让 DJ 花 2000 美元买混音台的现代社会 (～\'ω\'　)～',
      aiDisclosureTitle: '诚实声明 — 由 Antigravity AI 生成，作者未读代码且无专业背景',
      aiDisclosureBody:
        '本固件是使用 Antigravity AI 制作的，作者本人没有阅读过底层代码，也不具备固件开发专业知识。请严格将其视为实验性作品，务必自担风险并从极低音量开始测试。',
      tributeLead: '向 16 年前倾注极致用料的 Denon 工程师，以及先驱 whatmeansgithub 致敬。',
      tributeBody:
        '完全在浏览器本地为官方 Denon v2000 固件打补丁，解锁 24 种滤波音色、高精度 Auto-BPM 与 Mac UAC 2.0 免驱 USB 音频。',
      primaryCta: '打开浏览器补丁工具',
      secondaryCta: '先阅读安全须知',
      stats: {
        filtersLabel: '滤波器总数',
        filtersValue: '24种 (12×2)',
        buildsLabel: '发布版本',
        buildsValue: 'v3.4 A / B / C',
        statusLabel: '原型阶段',
        statusValue: '仅10天 · 实验版',
        usbLabel: 'USB 音频',
        usbValue: 'PC ASIO / Mac UAC2',
      },
    },
    safety: {
      sectionTitle: '刷机前必读 — 安全指南',
      sectionSubtitle: '用颜色清晰区分重点，刷入前请务必花 30 秒浏览这四项提醒。',
      bannerHeadline: 'AI 生成实验原型 — 未经代码审计，风险完全自负',
      bannerBody:
        '本项目由非专业人士借助 Antigravity AI 制作且未逐行阅读底层代码，实机运行测试仅数小时。切勿默认它没有 Bug，请务必从最小音量小心尝试。',
      cards: {
        hearing: {
          label: '最高警告 · 危险',
          title: '保护你、孩子和宠物的听力',
          points: [
            '魔改滤波器在特定条件下会产生极高声压，在大音量或已失真的扩声系统上极其危险。',
            '一旦死机或硬件溢出，可能突发满幅爆音，对你、旁人、儿童及宠物的听力造成永久性损伤。',
            '务必先将音量调至最低，再缓慢小幅上调。',
          ],
        },
        prototype: {
          label: '使用规则 · 注意',
          title: '诞生仅 10 天 — 仅限家中低音量测试',
          points: [
            '成熟固件理想上需要 100 小时以上实机测试，目前仍处于仅测试数小时的早期阶段。',
            '现阶段切勿用于夜店、公共演出或大声压音响系统。',
            '请至少等待 3 个月收集全球反馈，确认无严重问题后再考虑家庭派对或小型酒吧。',
          ],
        },
        headphone: {
          label: '护耳技巧 · 建议',
          title: '将耳机低频降至 -10 dB 以减轻听觉疲劳',
          pathLabel: '混音台菜单路径',
          pathValue: 'Utility → Audio → Head[Phones] → 向右转 4 格 → Low -10 dB',
          points: [
            '用耳机大音量玩这些激进滤波器会迅速消耗你一整周的听觉耐力。',
            '建议比平时更低音量监听，并在 Head[Phones] 中将低频调至 -10 dB 作为额外防护（不保证绝对安全）。',
          ],
        },
        efxQuirks: {
          label: '已知现象 · EFX',
          title: 'Version A 与 C 的效果器需格外留意',
          points: [
            '早期开发版本中曾观察到的现象：切换 EFX 时偶发死机、主电平表卡在最大值、关机数小时后设置丢失（Beat Breaker / Headphone EQ / USB 等）、Ping-Pong Delay 爆音。',
            'Version B 保持 EFX 引擎 100% 原厂未改动（但滤波器与 Auto-BPM 仍有修改，同样不保证绝对稳定）。',
          ],
        },
      },
      macCreditTitle: 'Mac USB 代码集成与致谢 whatmeansgithub',
      macCreditBody:
        '作者在 Windows 11 Home 上验证过开机，手头没有 Mac，因此 Mac UAC 2.0 免驱功能集成了 whatmeansgithub 为 DN-X1700 / DN-X1600 / DN-X600 分享的宝贵 USB 代码（PC 保持官方 ASIO 兼容）。没有你的贡献，我根本不敢挑战这个项目。非常欢迎 Mac 用户回报测试情况！',
      macCreditLink: 'whatmeansgithub (GitHub)',
    },
    patcher: {
      sectionTitle: '浏览器本地固件补丁工具',
      sectionSubtitle: '本站绝不托管或再分发官方 ROM。拖入你下载的 Denon 官方包，在本地安全打补丁。',
      noRomNotice: '文件绝不上传至任何服务器，解压 ZIP、SHA-256 校验与差分打补丁 100% 在本地完成。',
      step1Label: '步骤 01',
      step1Title: '从 Denon 官方获取 DN-X1600 v2000 固件',
      step1Desc:
        '请前往 Denon DJ 官方支持下载页（Legacy Products → DN-X1600）获取官方 v2000 固件包（.zip 或解压后的 .bin）。',
      step1Btn: '打开 Denon DJ 官方下载页',
      step1RefLink: '参考：whatmeansgithub DN-X1600',
      step2Label: '步骤 02',
      step2Title: '选择要生成的 CFW 版本',
      step3Label: '步骤 03',
      step3Title: '拖入官方 .zip 或 .bin 生成固件',
      dropHint: '将官方 DN-X1600 v2000 的 .zip 或 .bin 拖放到此处',
      dropSubhint: '支持直接拖入 .zip（纯 JS 自动解压、SHA-256 与 32-bit LE 校验和验证）',
      selectFileBtn: '选择文件',
      patchStatusReady: '补丁定义已加载（支持 v3.4 A / B / C）',
      patchStatusMissing: '尚未加载补丁 JSON（可在页面底部隐藏工具生成或手动加载）',
      patchLoadManualBtn: '加载 patches_v34.json',
      patchOpenStudioHint: '或使用页面最底部的隐藏双文件对比工具生成',
      steps: {
        read: '读取文件',
        unzip: '解压 ZIP',
        verifyBase: '校验 v2000',
        applyDiff: '应用差分',
        verifyOutput: '校验 SHA-256',
      },
      resultReadyTitle: '补丁生成并逐位校验通过！',
      resultDownloadBtn: '下载已打补丁的 .BIN',
      resultFileName: '输出文件名',
      resultSha256: '输出 SHA-256',
      resultChecksum: '32-bit LE 校验和',
      resultMatched: '与官方公布的 SHA-256 100% 完全一致',
      resultCustomMatch: '与当前加载补丁清单 100% 匹配',
      resetBtn: '处理其他文件',
      errors: {
        noPatchData:
          '尚未加载 patches_v34.json。请将其放入仓库 public/ 目录、点击上方加载按钮，或在页面底部隐藏对比工具中生成。',
        zipNoBin: 'ZIP 中未找到 DN-X1600 的 .bin 固件文件，请确认是否为官方 v2000 压缩包。',
        baseMismatch: '输入文件的 SHA-256 与官方原版 DN-X1600 v2000 ROM 不一致。',
        sizeMismatch: '输入 ROM 文件大小与预期不符。',
        outputMismatch: '生成后的 SHA-256 与预期不符，请检查补丁定义文件。',
        generic: '补丁处理失败，请检查文件格式。',
      },
    },
    filters: {
      sectionTitle: '24 种滤波器变体',
      sectionSubtitle: '12 种性格 × Normal / Isolator 模式。与效果器任意组合，无任何限制。',
      menuPathLabel: '混音台选择路径',
      menuPathValue: 'Utility → Audio → ParaSet',
      normalTab: 'Normal（12种）',
      isolatorTab: 'Isolator（12种 · 后缀 i）',
      normalSummary: '相对原厂 FW 整组增益校正（V_NormBoost = -0.04500f；取消原厂 12 点分裂，统一为左端 7 点旁通起的 XONE 连续扫频）。旋钮拧到底部不会彻底静音，保持自然过渡。',
      isolatorSummary:
        '相对原厂 FW 整组增益校正（V_IsoBoost = -0.04250f；12 点中频抑制 V_MidDGuard = 0.022f）。以更护耳的声压保持能量至 16:40，仅在最后 8 步（16:40–17:00）以细腻 S 曲线平滑淡出至完全静音，支持 i+i 组合。',
      favoriteTag: '作者最爱 (～\'ω\'　)～',
      favoriteNote: '我最喜欢 ACID 和 TUBE，快去用耳朵发掘你的最爱！',
      spiritTitle: '像 8-bit 时代的说明书一样，把惊喜留给你的耳朵',
      spiritBody:
        '虽然没能做成自定义参数，但我们把大家最想要的 12 种性格做进了 Normal 和 Isolator。就像 8-bit 时代的说明书只写最基础的提示，剩下的美妙体验留给你亲自探索。',
      tuningTitle: 'v3.4 滤波器全面调校笔记（节选）',
      tuningLead: '与 Antigravity 一起打磨的手感与余韵之作。',
      tuningItems: [
        {
          id: 'ISO',
          name: '全部 12 种 Isolator (...i)',
          desc: '以原厂 FW 为基准校准（V_IsoBoost = -0.04250f、12 点中频保护 V_MidDGuard = 0.022f），降低声压冲击并保留 16:40 饱满余韵与最后 8 步 S 曲线（u²(3-2u)）丝滑淡出。',
        },
        {
          id: 'DF303',
          name: 'DF303 / DF303 i',
          desc: '彻底脱离 ACID 衍生定位，重构为浑厚翻滚的中低频贝斯线专精滤波（14% 双峰 + 低中频脉冲强化）。',
        },
        {
          id: 'PCDJ',
          name: 'PCDJ / PCDJ i',
          desc: '重塑为从头到尾湿润饱满的强化版 Traktor 风格扫频。',
        },
        {
          id: 'TUBE',
          name: 'TUBE / TUBE i',
          desc: '强化狂野泛音与硬朗过载感的电子管音色。',
        },
        {
          id: 'DJM-V',
          name: 'DJM-V / DJM-V i',
          desc: '从 19:05 到 17:00 全程无级变化的 Pioneer 风格渐进曲线。',
        },
        {
          id: 'XONE',
          name: 'XONE1 · XONE2 / ACID · ECSTSY',
          desc: 'XONE2 柔韧有力；XONE1 保持清冷耐听的 14% 错相基准；ACID / ECSTSY 保留招牌性格并采用相对原厂校准的克制 Isolator 余韵。',
        },
      ],
    },
    versions: {
      sectionTitle: '版本对比与官方 SHA-256 校验值',
      sectionSubtitle: '可根据你对实验风险的接受度选择 A / B / C 三个版本。',
      commonTitle: '所有版本（A / B / C）共同包含',
      commonFeatures: [
        '24 种滤波器变体（12 种性格 × Normal / Isolator）',
        '升级版高精度 Auto-BPM 节拍器',
        '集成 whatmeansgithub 的 Mac UAC 2.0 USB 音频代码',
      ],
      commonLevels: '相对原厂 FW 整组增益：Normal -0.04500f · Isolator -0.04250f · 中频保护 +0.022f',
      tableHeaders: {
        variant: '版本',
        summary: '说明',
        fpu: '7次多项式 FPU 过载',
        efx: '效果器 (EFX)',
        caution: '保守度',
      },
      variants: {
        A: {
          title: 'Version A — Full',
          shortTag: '全量魔改 · 最具实验性',
          summary: '包含全部滤波魔改、7次多项式 FPU 过载以及修复过 Bug 的魔改 EFX。',
          configLine: '24 滤波器 + 7次 FPU 过载 + 魔改 EFX + 高精度 Auto-BPM',
          fpuLabel: '开启（全推力）',
          efxLabel: '已魔改（慎用）',
          cautionLabel: '最高注意',
        },
        B: {
          title: 'Version B — Stock EFX',
          shortTag: '纯原厂 EFX · EFX 最稳妥',
          summary: '包含全部滤波魔改与 FPU 过载，但 EFX 部分 100% 保留原厂未改动。',
          configLine: '24 滤波器 + 7次 FPU 过载 + 100% 原厂 EFX + 高精度 Auto-BPM',
          fpuLabel: '开启（全推力）',
          efxLabel: '100% 原厂',
          cautionLabel: 'EFX 最保守',
        },
        C: {
          title: 'Version C — Reduced FPU',
          shortTag: '关闭 FPU 过载 + 魔改 EFX',
          summary: '关闭 7次多项式 FPU 过载以减轻滤波运算负载，搭配魔改 EFX。',
          configLine: '24 滤波器（关闭 FPU 过载）+ 魔改 EFX + 高精度 Auto-BPM',
          fpuLabel: '关闭（轻负载）',
          efxLabel: '已魔改（慎用）',
          cautionLabel: '滤波较保守',
        },
      },
      copyHash: '复制 SHA-256',
      copiedHash: '已复制',
      noteB: '若想避开魔改 EFX 的潜在死机风险，建议优先测试 Version B。',
      noteC: '若希望降低滤波计算压力，可选择 Version C。',
      noteAll: '注：即使是 Version B 也修改了滤波器与 Auto-BPM，任何版本都不保证绝对无 Bug。',
    },
    board: {
      sectionTitle: '实机测试与安全反馈留言板',
      sectionSubtitle:
        '欢迎留下你的星级评价、测试版本（A/B/C）、安全感反馈和最喜欢的滤波器，随时加上表情符号 ٩(๑❛ᴗ❛๑)۶',
      statsTotal: '总报告数',
      statsAvg: '平均星级',
      statsSafe: '稳定占比',
      formTitle: '提交实机测试报告',
      identityModeLabel: '发布身份',
      anonOption: '匿名发布',
      namedOption: '显示我的昵称 / 账号',
      handlePlaceholder: 'DJ 昵称 / GitHub / X 账号等（40字内）',
      googleFillBtn: '用 Google 账号自动填入（可删除本人帖子）',
      googleSignedInAs: '已登录：',
      googleSignOutBtn: '退出',
      versionLabel: '测试版本',
      ratingLabel: '综合评分',
      safetyLabel: '安全稳定性感受',
      safetyOptions: {
        safe: '运行稳定，无异常',
        minor_issue: '有轻微异常或小 Bug',
        danger_crash: '出现死机或爆音警报',
      },
      filterLabel: '最喜欢的滤波器（可选）',
      filterNone: '还在体验 / 暂未选择',
      platformLabel: '使用系统',
      commentLabel: '使用感受、测试时长与 Bug 反馈（支持表情）',
      commentPlaceholder: '例如：在家低音量测试了 v3.4B 两小时，ACID i 的余韵太棒了 🎧',
      emojiHint: '一键插入表情：',
      submitBtn: '发布到留言板',
      submittingBtn: '提交中...',
      submitSuccess: '发布成功！感谢你为社区提供宝贵的实机反馈 🙏',
      submitError: '提交失败，请检查填写内容后重试。',
      filterAllVersions: '全部版本',
      filterAllSafety: '全部状态',
      emptyList: '还没有测试报告，来做第一位分享体验的 DJ 吧！',
      loadingList: '正在加载留言...',
      deleteBtn: '删除',
      anonymousBadge: '匿名测试者',
      verifiedBadge: '已认证',
    },
    easterEgg: {
      triggerText: 'SERVICE MODE · <<HACK OR NOTHING>>',
      triggerHint: '翻到最底部的硬件发烧友隐藏彩蛋',
      closeBtn: '关闭控制台',
      title: '隐藏工程师室 — 双文件对比与补丁 JSON 生成器',
      subtitle:
        '恭喜发现彩蛋！在浏览器本地对比官方原版 v2000 .bin 与魔改版 A/B/C .bin，即可直接生成 patches_v34.json 并立即加载到上方测试。',
      stepBase: '1. 官方原版基础 ROM（base_vanilla.bin）',
      stepBaseHint: '选择未修改的官方 DN-X1600 v2000 .bin',
      stepVariants: '2. 魔改 CFW ROM（可任选 A / B / C）',
      stepVariantsHint: '拖入或选择对应版本的魔改 .bin',
      generateBtn: '全字节对比并生成补丁 JSON',
      generatingBtn: '正在逐字节对比并计算 SHA-256...',
      downloadJsonBtn: '下载 patches_v34.json',
      downloadJsBtn: '下载 patches_v34.js（本地 file://）',
      hotLoadBtn: '立即载入上方补丁工具测试',
      hotLoadedBadge: '已载入上方补丁工具！',
      summaryTitle: '差分结果摘要',
      changedBytesLabel: '变动字节数',
      chunksLabel: '差分块数',
      checksumLabel: '32-bit LE 校验和',
      baseHashLabel: '原版 ROM SHA-256',
      deployGuide: '将 patches_v34.json 放入仓库的 public/ 目录即可让网站自动加载。',
    },
    footer: {
      respectLine: '致敬 16 年前的 Denon DN-X1600 工程师团队、whatmeansgithub 以及全世界的硬件探索者。',
      disclaimerLine: 'Denon DJ 与 DN-X1600 归各自版权方所有。本站不托管或分发任何官方固件文件。',
      closingMotto: '谨慎实验，乐于分享，最重要的是保护好你的听力。HACK OR NOTHING.',
    },
  },

  ko: {
    meta: { langName: '한국어', dateLocale: 'ko-KR' },
    nav: {
      brand: 'DN-X1600 CFW',
      safety: '안전 가이드',
      patcher: '패처',
      filters: '24종 필터',
      versions: '버전 비교',
      board: '테스트 게시판',
    },
    hero: {
      vfdLine1: '<<HACK OR NOTHING>> v3.4',
      vfdLine2: 'DENON DN-X1600 · 24 FILTERS · AUTO-BPM · MAC USB',
      headline: '16년 전 명기 Denon DN-X1600을 당신의 귀로 다시 발견하세요.',
      subline:
        'DJM에 대한 존중은 잊지 않고 — 그나저나 DJ 믹서에 2,000달러를 쓰게 만드는 현대 사회에 대해 유쾌하게 이야기해 볼까요 (～\'ω\'　)～',
      aiDisclosureTitle: '솔직한 고지 — Antigravity AI로 제작, 코드 미열람 & 비전문가',
      aiDisclosureBody:
        '이 펌웨어는 Antigravity AI로 제작되어 작성자 본인도 실제 코드를 읽지 않았으며 펌웨어 전문 지식이 없습니다. 완전한 실험작으로 여기고 반드시 본인 책임하에 아주 작은 볼륨부터 테스트하세요.',
      tributeLead: '16년 전 아낌없는 물량을 쏟아부은 Denon 엔지니어들과 선구자 whatmeansgithub 님께 존경을 담아.',
      tributeBody:
        '공식 Denon v2000 펌웨어를 브라우저 안에서 안전하게 패치하여 24종 필터, 고정밀 Auto-BPM, Mac UAC 2.0 USB 오디오를 적용할 수 있습니다.',
      primaryCta: '브라우저 패처 열기',
      secondaryCta: '안전 가이드 먼저 읽기',
      stats: {
        filtersLabel: '총 필터 수',
        filtersValue: '24종 (12×2)',
        buildsLabel: '공개 빌드',
        buildsValue: 'v3.4 A / B / C',
        statusLabel: '프로토타입 단계',
        statusValue: '생후 10일 · 베타',
        usbLabel: 'USB 오디오',
        usbValue: 'PC ASIO / Mac UAC2',
      },
    },
    safety: {
      sectionTitle: '플래싱 전 필독 — 안전 가이드',
      sectionSubtitle: '중요한 경고만 색상으로 구분했습니다. 적용 전 30초만 확인해 주세요.',
      bannerHeadline: 'AI 제작 프로토타입 — 코드 미검증 & 전적으로 본인 책임',
      bannerBody:
        '전문 지식 없이 Antigravity AI로 만들었고 실제 코드를 직접 읽지 않았으며, 실기 테스트도 몇 시간뿐입니다. 버그가 없다고 믿지 마시고 반드시 최소 볼륨에서 조심스럽게 시작하세요.',
      cards: {
        hearing: {
          label: '최우선 · 위험',
          title: '청력, 어린이, 반려동물을 지켜주세요',
          points: [
            '개조된 필터는 매우 높은 음압을 출력하므로 큰 볼륨이나 이미 왜곡된 PA 시스템에서는 매우 위험합니다.',
            '오작동이나 하드웨어 오버플로우 시 갑작스러운 최대 폭음이 발생해 본인, 주변인, 어린이, 반려동물의 청력에 영구적 손상을 줄 수 있습니다.',
            '반드시 볼륨을 최소로 두고 조금씩 올리세요.',
          ],
        },
        prototype: {
          label: '사용 수칙 · 주의',
          title: '생후 10일 — 집에서 작은 볼륨 테스트 전용',
          points: [
            '안정적인 CFW는 이상적으로 100시간 이상의 실기 검증이 필요하지만 아직 몇 시간만 테스트되었습니다.',
            '클럽, 공공 행사장, 고음압 환경에서는 절대 사용하지 마세요.',
            '최소 3개월 이상 전 세계 버그 제보를 지켜본 뒤 심각한 문제가 없을 때 홈파티나 소규모 바 사용을 고려하세요.',
          ],
        },
        headphone: {
          label: '청력 보호 · 팁',
          title: '헤드폰 저음을 -10 dB로 낮춰 귀를 보호하세요',
          pathLabel: '믹서 메뉴 경로',
          pathValue: 'Utility → Audio → Head[Phones] → 오른쪽으로 4클릭 → Low -10 dB',
          points: [
            '강한 필터를 헤드폰에서 큰 소리로 쓰면 일주일 치 귀 체력이 순식간에 소모됩니다.',
            '평소보다 작은 음량으로 모니터링하고 Head[Phones] 저음을 -10 dB로 낮추는 것을 권장합니다 (완벽한 보호를 보장하지는 않습니다).',
          ],
        },
        efxQuirks: {
          label: '알려진 현상 · EFX',
          title: '특히 Version A와 C의 이펙터에 주의하세요',
          points: [
            '이전 버전 개발 중 확인된 현상: EFX 전환 중 간헐적 크래시, 마스터 레벨 미터 최대치 고정, 전원 OFF 수 시간 후 설정 초기화(Beat Breaker / Headphone EQ / USB 등), Ping-Pong Delay 팝 노이즈.',
            'Version B는 EFX 엔진을 100% 순정 상태로 유지합니다(단 필터와 Auto-BPM은 개조되어 B 역시 무보증입니다).',
          ],
        },
      },
      macCreditTitle: 'Mac USB 코드 통합 및 whatmeansgithub 님께 감사',
      macCreditBody:
        'Windows 11 Home에서 부팅을 확인했으며 Mac은 보유하고 있지 않아, DN-X1700 / DN-X1600 / DN-X600용 CFW를 공개해 주신 whatmeansgithub 님의 Mac USB 코드(PC 공식 ASIO 호환 / Mac 무드라이버 UAC 2.0)를 통합했습니다. 덕분에 도전할 용기를 얻었습니다. Mac 사용자분들의 테스트 보고를 기다립니다!',
      macCreditLink: 'whatmeansgithub (GitHub)',
    },
    patcher: {
      sectionTitle: '브라우저 로컬 펌웨어 패처',
      sectionSubtitle: '저작권이 있는 공식 ROM은 호스팅하지 않습니다. 공식 Denon 파일을 끌어다 브라우저에서 직접 패치하세요.',
      noRomNotice: '파일은 서버로 전송되지 않으며 ZIP 해제, SHA-256 검증, 패치 모두 100% 브라우저 내부에서만 실행됩니다.',
      step1Label: 'STEP 01',
      step1Title: 'Denon 공식 DN-X1600 v2000 펌웨어 다운로드',
      step1Desc:
        'Denon DJ 공식 다운로드 페이지(Legacy Products → DN-X1600)에서 공식 v2000 패키지(.zip 또는 .bin)를 받으세요.',
      step1Btn: 'Denon DJ 공식 다운로드 열기',
      step1RefLink: '참고: whatmeansgithub DN-X1600',
      step2Label: 'STEP 02',
      step2Title: '생성할 CFW 버전 선택',
      step3Label: 'STEP 03',
      step3Title: '공식 .zip 또는 .bin 드롭으로 패치 생성',
      dropHint: '공식 DN-X1600 v2000 .zip 또는 .bin 파일을 여기에 드래그 앤 드롭',
      dropSubhint: '.zip 그대로 투입 가능 (순수 JS 자동 해제, SHA-256 및 32-bit LE 체크섬 검증)',
      selectFileBtn: '파일 선택',
      patchStatusReady: '패치 정의 로드 완료 (v3.4 A / B / C 준비됨)',
      patchStatusMissing: '패치 JSON 미로드 (하단 숨김 도구에서 생성하거나 수동 로드)',
      patchLoadManualBtn: 'patches_v34.json 불러오기',
      patchOpenStudioHint: '또는 맨 아래 숨겨진 2파일 비교 도구에서 새로 생성하세요',
      steps: {
        read: '파일 읽기',
        unzip: 'ZIP 해제',
        verifyBase: 'v2000 검증',
        applyDiff: '차분 패치',
        verifyOutput: 'SHA-256 검증',
      },
      resultReadyTitle: '패치 및 비트 검증 완료!',
      resultDownloadBtn: '패치된 .BIN 다운로드',
      resultFileName: '출력 파일명',
      resultSha256: '출력 SHA-256',
      resultChecksum: '32-bit LE 체크섬',
      resultMatched: '공식 공개 SHA-256과 100% 비트 일치',
      resultCustomMatch: '로드된 패치 매니페스트와 100% 일치',
      resetBtn: '다른 파일 처리',
      errors: {
        noPatchData:
          'patches_v34.json이 아직 로드되지 않았습니다. 저장소 public/ 폴더에 두거나 위 버튼, 또는 하단 숨김 도구에서 생성하세요.',
        zipNoBin: 'ZIP 안에서 DN-X1600 .bin 펌웨어를 찾지 못했습니다. 공식 v2000 파일인지 확인하세요.',
        baseMismatch: '입력 파일의 SHA-256이 공식 순정 DN-X1600 v2000 ROM과 일치하지 않습니다.',
        sizeMismatch: '입력 ROM 크기가 예상과 다릅니다.',
        outputMismatch: '패치 후 SHA-256이 예상값과 일치하지 않습니다.',
        generic: '패치 중 오류가 발생했습니다. 파일 형식을 확인해 주세요.',
      },
    },
    filters: {
      sectionTitle: '24종 필터 바리에이션',
      sectionSubtitle: '12종 캐릭터 × Normal / Isolator 모드. 믹서 내장 이펙터와 자유롭게 조합할 수 있습니다.',
      menuPathLabel: '믹서 메뉴 경로',
      menuPathValue: 'Utility → Audio → ParaSet',
      normalTab: 'Normal (12종)',
      isolatorTab: 'Isolator (12종 · 끝 i)',
      normalSummary: '순정 FW 대비 뱅크 게인 보정 (V_NormBoost = -0.04500f / 순정 12시 분기 대신 7시 바이패스 XONE 연속 스윕). 노브 끝에서도 소리가 완전히 끊기지 않아 자연스러운 연결이 가능합니다.',
      isolatorSummary:
        '순정 FW 대비 뱅크 게인 보정 (V_IsoBoost = -0.04250f / 12시 중역 딥 억제 V_MidDGuard = 0.022f). 귀에 부담이 덜한 균형으로 16:40까지 여운을 유지하다 마지막 8스텝(16:40~17:00)에서만 S커브로 매끄럽게 무음으로 사라집니다. i+i 조합 가능.',
      favoriteTag: '제작자 최애 (～\'ω\'　)～',
      favoriteNote: '제 최애는 ACID와 TUBE입니다! 여러분만의 최애 필터를 찾아보세요.',
      spiritTitle: '8비트 시절 설명서처럼, 나머지는 귀로 발견하세요',
      spiritBody:
        '사용자 개별 커스텀 대신 원하는 12가지 개성을 Normal과 Isolator에 모두 담았습니다. 최소한의 힌트만 남기던 8비트 설명서처럼, 진짜 매력은 직접 노브를 돌려 느끼시길 바랍니다.',
      tuningTitle: 'v3.4 필터 튜닝 개발 노트 (발췌)',
      tuningLead: 'Antigravity와 함께 손맛과 여운에 집중해 조율했습니다.',
      tuningItems: [
        {
          id: 'ISO',
          name: 'Isolator 전체 12종 (...i)',
          desc: '순정 FW 기준으로 재정비(V_IsoBoost = -0.04250f, 12시 중역 가드 V_MidDGuard = 0.022f)하여 과도한 음압을 억제하면서도 16:40까지의 여운과 마지막 8스텝 S커브(u²(3-2u)) 페이드를 유지했습니다.',
        },
        {
          id: 'DF303',
          name: 'DF303 / DF303 i',
          desc: 'ACID 아류에서 탈피해 두툼한 중저역 베이스라인에 특화된 캐릭터로 전면 재설계(14% 트윈피크 + 중저역 펄스).',
        },
        {
          id: 'PCDJ',
          name: 'PCDJ / PCDJ i',
          desc: '처음부터 끝까지 촉촉하고 두꺼운 강화판 Traktor 스타일 스윕.',
        },
        {
          id: 'TUBE',
          name: 'TUBE / TUBE i',
          desc: '강렬한 배음과 단단한 드라이브감을 강조한 진공관 캐릭터.',
        },
        {
          id: 'DJM-V',
          name: 'DJM-V / DJM-V i',
          desc: '19:05부터 17:00까지 매끄럽게 변화하는 Pioneer 스타일 프로그레시브 커브.',
        },
        {
          id: 'XONE',
          name: 'XONE1 · XONE2 / ACID · ECSTSY',
          desc: 'XONE2는 부드러운 균형과 적당한 펀치, XONE1은 피로감 적은 쿨한 14% 스태거 기준. ACID / ECSTSY도 고유 개성을 유지하며 순정 기준의 차분한 아이소 여운을 적용했습니다.',
        },
      ],
    },
    versions: {
      sectionTitle: '버전 비교 및 공식 SHA-256',
      sectionSubtitle: '테스트 성향과 안정성 기준에 따라 A / B / C 중 선택하세요.',
      commonTitle: '모든 버전(A / B / C) 공통 포함',
      commonFeatures: [
        '24종 필터 바리에이션 (12캐릭터 × Normal / Isolator)',
        '개선된 고정밀 Auto-BPM 카운터',
        'whatmeansgithub Mac UAC 2.0 USB 오디오 코드 통합',
      ],
      commonLevels: '순정 FW 대비 뱅크 게인: Normal -0.04500f · Isolator -0.04250f · 12시 중역 가드 +0.022f',
      tableHeaders: {
        variant: '버전',
        summary: '구성 설명',
        fpu: '7차 다항식 FPU 과구동',
        efx: '이펙터 (EFX)',
        caution: '주의 수준',
      },
      variants: {
        A: {
          title: 'Version A — Full',
          shortTag: '풀 개조 · 가장 실험적',
          summary: '모든 필터 개조, 7차 다항식 FPU 과구동, 버그 수정된 개조 EFX 전체 탑재.',
          configLine: '24 필터 + 7차 FPU 과구동 + 개조 EFX + 고정밀 Auto-BPM',
          fpuLabel: 'ON (풀 드라이브)',
          efxLabel: '개조됨 (주의)',
          cautionLabel: '최고 주의',
        },
        B: {
          title: 'Version B — Stock EFX',
          shortTag: '100% 순정 EFX · EFX 최보수',
          summary: '모든 필터 개조와 FPU 과구동을 탑재하되 EFX는 100% 순정 그대로 유지.',
          configLine: '24 필터 + 7차 FPU 과구동 + 100% 순정 EFX + 고정밀 Auto-BPM',
          fpuLabel: 'ON (풀 드라이브)',
          efxLabel: '100% 순정',
          cautionLabel: 'EFX 가장 안전',
        },
        C: {
          title: 'Version C — Reduced FPU',
          shortTag: 'FPU 과구동 OFF + 개조 EFX',
          summary: '7차 다항식 FPU 과구동을 꺼서 필터 연산 부담을 줄이고 개조 EFX를 탑재.',
          configLine: '24 필터 (FPU OFF) + 개조 EFX + 고정밀 Auto-BPM',
          fpuLabel: 'OFF (경량 처리)',
          efxLabel: '개조됨 (주의)',
          cautionLabel: '필터 보수적',
        },
      },
      copyHash: 'SHA-256 복사',
      copiedHash: '복사됨',
      noteB: 'EFX 크래시 위험을 피하고 싶다면 Version B부터 시작하세요.',
      noteC: '필터 연산 부담을 줄이고 싶다면 Version C를 선택할 수 있습니다.',
      noteAll: '참고: Version B도 필터와 Auto-BPM은 개조되어 있으므로 어떤 버전도 무오류를 보장하지 않습니다.',
    },
    board: {
      sectionTitle: '실기 검증 및 후기 게시판',
      sectionSubtitle:
        '솔직한 별점, 테스트한 버전(A/B/C), 안전성 체감, 최애 필터를 이모지와 함께 편하게 남겨주세요 ٩(๑❛ᴗ❛๑)۶',
      statsTotal: '총 리포트',
      statsAvg: '평균 별점',
      statsSafe: '안정 비율',
      formTitle: '테스트 리포트 작성',
      identityModeLabel: '작성자 표시 방식',
      anonOption: '익명으로 작성',
      namedOption: '내 닉네임 / 계정 표시',
      handlePlaceholder: 'DJ 닉네임 / GitHub / X 계정 등 (40자 이내)',
      googleFillBtn: 'Google 계정으로 자동 입력 (본인 글 삭제 가능)',
      googleSignedInAs: '로그인됨:',
      googleSignOutBtn: '로그아웃',
      versionLabel: '테스트 버전',
      ratingLabel: '별점 평가',
      safetyLabel: '안전성 체감',
      safetyOptions: {
        safe: '문제없이 안정적',
        minor_issue: '사소한 버그 / 위화감 있음',
        danger_crash: '크래시 / 폭음 등 위험 주의',
      },
      filterLabel: '최애 필터 (선택)',
      filterNone: '아직 탐색 중 / 선택 안 함',
      platformLabel: '사용 OS',
      commentLabel: '후기, 테스트 시간 및 버그 제보 (이모지 OK)',
      commentPlaceholder: '예: 집에서 작은 볼륨으로 v3.4B 2시간 테스트했어요! ACID i 여운 최고입니다 🎧',
      emojiHint: '원클릭 이모지 삽입:',
      submitBtn: '게시판에 등록',
      submittingBtn: '전송 중...',
      submitSuccess: '리포트가 등록되었습니다! 소중한 피드백 감사합니다 🙏',
      submitError: '등록에 실패했습니다. 입력 내용을 확인해 주세요.',
      filterAllVersions: '전체 버전',
      filterAllSafety: '전체 상태',
      emptyList: '아직 리포트가 없습니다. 첫 번째 테스터로 후기를 남겨보세요!',
      loadingList: '리포트를 불러오는 중...',
      deleteBtn: '삭제',
      anonymousBadge: '익명 테스터',
      verifiedBadge: '인증됨',
    },
    easterEgg: {
      triggerText: 'SERVICE MODE · <<HACK OR NOTHING>>',
      triggerHint: '맨 아래까지 내려온 장비 마니아를 위한 숨김 기능',
      closeBtn: '콘솔 닫기',
      title: '숨겨진 엔지니어실 — 2파일 비교 & 패치 JSON 빌더',
      subtitle:
        '잘 찾으셨네요! 순정 v2000 .bin과 개조 .bin(A/B/C)을 브라우저 안에서 직접 비교해 새 patches_v34.json을 만들고 위 패처에 바로 반영해 테스트할 수 있습니다.',
      stepBase: '1. 공식 순정 베이스 ROM (base_vanilla.bin)',
      stepBaseHint: '수정되지 않은 공식 DN-X1600 v2000 .bin 선택',
      stepVariants: '2. 개조된 CFW ROM (A / B / C 선택)',
      stepVariantsHint: '필요한 버전의 개조 .bin 파일 선택',
      generateBtn: '전체 바이트 비교 & 패치 JSON 생성',
      generatingBtn: '바이너리 비교 및 SHA-256 계산 중...',
      downloadJsonBtn: 'patches_v34.json 저장',
      downloadJsBtn: 'patches_v34.js 저장 (로컬 file://)',
      hotLoadBtn: '위 패처에 바로 반영해 테스트',
      hotLoadedBadge: '위 패처에 반영 완료!',
      summaryTitle: '차분 추출 결과',
      changedBytesLabel: '변경 바이트',
      chunksLabel: '차분 청크',
      checksumLabel: '32-bit LE 체크섬',
      baseHashLabel: '순정 ROM SHA-256',
      deployGuide: '저장한 patches_v34.json을 GitHub 저장소의 public/ 폴더에 두면 자동으로 로드됩니다.',
    },
    footer: {
      respectLine: '16년 전 Denon DN-X1600 엔지니어들, whatmeansgithub 님, 그리고 전 세계 하드웨어 탐험가들에게 바칩니다.',
      disclaimerLine: 'Denon DJ 및 DN-X1600은 각 권리자의 상표입니다. 본 사이트는 공식 펌웨어를 호스팅하거나 재배포하지 않습니다.',
      closingMotto: '신중히 실험하고, 무엇보다 당신의 청력을 소중히 여기세요. HACK OR NOTHING.',
    },
  },
};
