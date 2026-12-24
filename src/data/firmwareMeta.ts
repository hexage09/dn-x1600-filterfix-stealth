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
    code: 'v3.1A.',
    romFileName: 'CFW_X1600_Stealth_X2077_v3.1A_dot.BIN',
    oledDisplay: '<<HACK OR NOTHING>> v3.1A.',
    sha256: 'F1851DEB3BDF1609D03F23575EB9C65997C28C7C8A845E0345E7E555D8F36B81',
    hasFpuOverdrive: true,
    hasModdedEfx: true,
    accentHex: '#F43F5E',
  },
  B: {
    id: 'B',
    code: 'v3.1B.',
    romFileName: 'CFW_X1600_Stealth_X2077_v3.1B_dot.BIN',
    oledDisplay: '<<HACK OR NOTHING>> v3.1B.',
    sha256: 'E6A39CCB1E4733D5523EFE380DFE6D0F754EA823B4046744EEA9DE41880DAAF2',
    hasFpuOverdrive: true,
    hasModdedEfx: false,
    accentHex: '#22D3EE',
  },
  C: {
    id: 'C',
    code: 'v3.1C.',
    romFileName: 'CFW_X1600_Stealth_X2077_v3.1C_dot.BIN',
    oledDisplay: '<<HACK OR NOTHING>> v3.1C.',
    sha256: 'B732271707D9D113687FD2AD171EBD8CCB281A01F11D5BA683C3D94CC36AAC85',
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
