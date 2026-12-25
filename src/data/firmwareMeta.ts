export type VariantKey = 'A' | 'B' | 'C';

export interface VariantSpec {
  id: VariantKey;
  code: string;
  romFileName: string;
  oledDisplay: string;
  sha256: string;
  hasFpuOverdrive: boolean;
  hasModdedEfx: boolean;
  accentHex: string;
}

export interface FilterCharacter {
  id: string;
  normalLabel: string;
  isolatorLabel: string;
  isFavorite?: boolean;
  hasDevNote?: boolean;
}

export const OFFICIAL_DENON_DOWNLOADS_URL = 'https://www.denondj.com/downloads.html';
export const WHATMEANSGITHUB_X1600_URL = 'https://whatmeansgithub.github.io/DN-X1700/x1600/';
export const WHATMEANSGITHUB_REPO_URL = 'https://github.com/WhatMeansGithub/DN-X1700';
export const WHATMEANSGITHUB_README_URL = 'https://github.com/WhatMeansGithub/DN-X1700#readme';

export const VARIANT_SPECS: Record<VariantKey, VariantSpec> = {
  A: {
    id: 'A',
    code: 'v3.4A',
    romFileName: 'CFW_X1600_Stealth_X2077_v3.4A.BIN',
    oledDisplay: '<<HACK OR NOTHING>> v3.4A',
    sha256: 'AFD2BCE9A5B8C0EEA092B5BE97910C062F83CBF7FFB698C9125AF488CB6029F1',
    hasFpuOverdrive: true,
    hasModdedEfx: true,
    accentHex: '#F43F5E',
  },
  B: {
    id: 'B',
    code: 'v3.4B',
    romFileName: 'CFW_X1600_Stealth_X2077_v3.4B.BIN',
    oledDisplay: '<<HACK OR NOTHING>> v3.4B',
    sha256: 'B0464F2FBBAFBF4432DCD06C1E87D1EFDF2400F0DC7FA49BB7BD09575AAF3D41',
    hasFpuOverdrive: true,
    hasModdedEfx: false,
    accentHex: '#22D3EE',
  },
  C: {
    id: 'C',
    code: 'v3.4C',
    romFileName: 'CFW_X1600_Stealth_X2077_v3.4C.BIN',
    oledDisplay: '<<HACK OR NOTHING>> v3.4C',
    sha256: '3C340BCA14E4881C8182AAC6800873D1502D3A18CC7FDBCE1521D2B1492A8421',
    hasFpuOverdrive: false,
    hasModdedEfx: true,
    accentHex: '#F59E0B',
  },
};

export const FILTER_CHARACTERS: FilterCharacter[] = [
  { id: 'XONE1', normalLabel: 'XONE1', isolatorLabel: 'XONE1 i', hasDevNote: true },
  { id: 'XONE2', normalLabel: 'XONE2', isolatorLabel: 'XONE2 i', hasDevNote: true },
  { id: 'PCDJ', normalLabel: 'PCDJ', isolatorLabel: 'PCDJ  i', hasDevNote: true },
  { id: 'DB4', normalLabel: 'DB4', isolatorLabel: 'DB4   i' },
  { id: 'DJM-V', normalLabel: 'DJM-V', isolatorLabel: 'DJM-V i', hasDevNote: true },
  { id: 'TUBE', normalLabel: 'TUBE', isolatorLabel: 'TUBE  i', isFavorite: true, hasDevNote: true },
  { id: 'DF303', normalLabel: 'DF303', isolatorLabel: 'DF303 i', hasDevNote: true },
  { id: 'ECSTSY', normalLabel: 'ECSTSY', isolatorLabel: 'ECSTSYi', hasDevNote: true },
  { id: 'ACID', normalLabel: 'ACID', isolatorLabel: 'ACID  i', isFavorite: true, hasDevNote: true },
  { id: 'RAVE', normalLabel: 'RAVE', isolatorLabel: 'RAVE  i' },
  { id: 'SUBKIL', normalLabel: 'SUBKIL', isolatorLabel: 'SUBKILi' },
  { id: 'SCREAM', normalLabel: 'SCREAM', isolatorLabel: 'SCREAMi' },
];

export const QUICK_EMOJIS = ['🎧', '🎛️', '🔥', '💙', '⚠️', '🐾', '🍎', '✅', '💥', '🙏', '✨', '🎶'];
