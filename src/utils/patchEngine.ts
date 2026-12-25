import { VARIANT_SPECS, type VariantKey } from '../data/firmwareMeta';

export interface PatchChunk {
  offset: number;
  data: string; // Base64 bytes
}

export interface PatchVariantEntry {
  variant: VariantKey;
  romFileName: string;
  oledDisplay: string;
  expectedSha256: string;
  expectedSize: number;
  changedBytes: number;
  checksum32LE: string;
  chunks: PatchChunk[];
}

export interface PatchManifest {
  schemaVersion: string;
  generator: string;
  createdAt: string;
  baseRom: {
    size: number;
    sha256: string;
    fileName?: string;
  };
  variants: Partial<Record<VariantKey, PatchVariantEntry>>;
}

export interface ExtractedInput {
  bytes: Uint8Array;
  fileName: string;
  fromZip: boolean;
}

export function uint8ToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}

export function base64ToUint8(b64: string): Uint8Array {
  const binary = atob(b64);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

export async function computeSha256Hex(bytes: Uint8Array): Promise<string> {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const hashBuffer = await crypto.subtle.digest('SHA-256', copy.buffer);
  const hashArray = new Uint8Array(hashBuffer);
  return Array.from(hashArray)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
}

export function computeChecksum32LE(bytes: Uint8Array): string {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const wordCount = Math.floor(bytes.byteLength / 4);
  let sum = 0;
  for (let i = 0; i < wordCount; i++) {
    sum = (sum + view.getUint32(i * 4, true)) >>> 0;
  }
  return `0x${sum.toString(16).toUpperCase().padStart(8, '0')}`;
}

async function inflateRawBytes(compressed: Uint8Array): Promise<Uint8Array> {
  if (typeof DecompressionStream === 'undefined') {
    throw new Error('Browser does not support DecompressionStream for ZIP extraction.');
  }
  const copy = new Uint8Array(compressed.byteLength);
  copy.set(compressed);
  const ds = new DecompressionStream('deflate-raw');
  const stream = new Blob([copy]).stream().pipeThrough(ds);
  const arrayBuffer = await new Response(stream).arrayBuffer();
  return new Uint8Array(arrayBuffer);
}

function isZipHeader(bytes: Uint8Array): boolean {
  return (
    bytes.length >= 4 &&
    bytes[0] === 0x50 &&
    bytes[1] === 0x4b &&
    (bytes[2] === 0x03 || bytes[2] === 0x05 || bytes[2] === 0x07) &&
    (bytes[3] === 0x04 || bytes[3] === 0x06 || bytes[3] === 0x08)
  );
}

interface ZipCentralEntry {
  name: string;
  compressionMethod: number;
  compressedSize: number;
  uncompressedSize: number;
  localHeaderOffset: number;
}

function parseCentralDirectory(bytes: Uint8Array): ZipCentralEntry[] {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const minEocd = Math.max(0, bytes.length - 65557);
  let eocdOffset = -1;

  for (let i = bytes.length - 22; i >= minEocd; i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }

  if (eocdOffset < 0) {
    throw new Error('Invalid ZIP archive: End of Central Directory not found.');
  }

  const totalEntries = view.getUint16(eocdOffset + 10, true);
  const cdOffset = view.getUint32(eocdOffset + 16, true);
  const decoder = new TextDecoder('utf-8');
  const entries: ZipCentralEntry[] = [];

  let cursor = cdOffset;
  for (let i = 0; i < totalEntries; i++) {
    if (cursor + 46 > bytes.length || view.getUint32(cursor, true) !== 0x02014b50) {
      break;
    }
    const compressionMethod = view.getUint16(cursor + 10, true);
    const compressedSize = view.getUint32(cursor + 20, true);
    const uncompressedSize = view.getUint32(cursor + 24, true);
    const nameLen = view.getUint16(cursor + 28, true);
    const extraLen = view.getUint16(cursor + 30, true);
    const commentLen = view.getUint16(cursor + 32, true);
    const localHeaderOffset = view.getUint32(cursor + 42, true);
    const name = decoder.decode(bytes.subarray(cursor + 46, cursor + 46 + nameLen));

    entries.push({
      name,
      compressionMethod,
      compressedSize,
      uncompressedSize,
      localHeaderOffset,
    });

    cursor += 46 + nameLen + extraLen + commentLen;
  }

  return entries;
}

async function extractEntryBytes(bytes: Uint8Array, entry: ZipCentralEntry): Promise<Uint8Array> {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const offset = entry.localHeaderOffset;
  if (offset + 30 > bytes.length || view.getUint32(offset, true) !== 0x04034b50) {
    throw new Error('Corrupt ZIP local file header.');
  }
  const nameLen = view.getUint16(offset + 26, true);
  const extraLen = view.getUint16(offset + 28, true);
  const dataStart = offset + 30 + nameLen + extraLen;
  const compressedSlice = bytes.subarray(dataStart, dataStart + entry.compressedSize);

  if (entry.compressionMethod === 0) {
    const out = new Uint8Array(compressedSlice.byteLength);
    out.set(compressedSlice);
    return out;
  }
  if (entry.compressionMethod === 8) {
    return inflateRawBytes(compressedSlice);
  }
  throw new Error(`Unsupported ZIP compression method: ${entry.compressionMethod}`);
}

export async function extractFirmwareInput(file: File): Promise<ExtractedInput> {
  const rawBuffer = await file.arrayBuffer();
  const rawBytes = new Uint8Array(rawBuffer);

  if (!isZipHeader(rawBytes)) {
    return {
      bytes: rawBytes,
      fileName: file.name,
      fromZip: false,
    };
  }

  const extracted = await extractBinFromZipBytes(rawBytes, 0);
  if (!extracted) {
    throw new Error('ZIP_NO_BIN');
  }
  return extracted;
}

async function extractBinFromZipBytes(bytes: Uint8Array, depth: number): Promise<ExtractedInput | null> {
  if (depth > 2) return null;
  const entries = parseCentralDirectory(bytes);

  const binCandidates = entries
    .filter((e) => {
      const lower = e.name.toLowerCase();
      return (
        !e.name.endsWith('/') &&
        !lower.includes('__macosx/') &&
        !lower.split('/').pop()?.startsWith('._') &&
        lower.endsWith('.bin')
      );
    })
    .sort((a, b) => {
      const aScore = a.name.toLowerCase().includes('x1600') ? 1 : 0;
      const bScore = b.name.toLowerCase().includes('x1600') ? 1 : 0;
      if (aScore !== bScore) return bScore - aScore;
      return b.uncompressedSize - a.uncompressedSize;
    });

  if (binCandidates.length > 0) {
    const chosen = binCandidates[0];
    const binBytes = await extractEntryBytes(bytes, chosen);
    return {
      bytes: binBytes,
      fileName: chosen.name.split('/').pop() || chosen.name,
      fromZip: true,
    };
  }

  // Fallback: check one level of nested ZIP if manufacturer bundled a zip inside a zip
  const zipCandidates = entries.filter(
    (e) => !e.name.endsWith('/') && !e.name.toLowerCase().includes('__macosx/') && e.name.toLowerCase().endsWith('.zip'),
  );
  for (const nested of zipCandidates) {
    const nestedBytes = await extractEntryBytes(bytes, nested);
    if (isZipHeader(nestedBytes)) {
      const found = await extractBinFromZipBytes(nestedBytes, depth + 1);
      if (found) return found;
    }
  }

  return null;
}

export async function buildPatchVariant(
  variant: VariantKey,
  baseBytes: Uint8Array,
  modBytes: Uint8Array,
): Promise<PatchVariantEntry> {
  if (baseBytes.length !== modBytes.length) {
    throw new Error(
      `ROM size mismatch for ${variant}: base is ${baseBytes.length} bytes, modded is ${modBytes.length} bytes.`,
    );
  }

  const chunks: PatchChunk[] = [];
  let changedBytes = 0;
  let i = 0;
  const len = baseBytes.length;

  while (i < len) {
    if (baseBytes[i] !== modBytes[i]) {
      const start = i;
      let end = i;
      let sameRun = 0;

      while (i < len) {
        if (baseBytes[i] !== modBytes[i]) {
          changedBytes++;
          end = i + 1;
          sameRun = 0;
        } else {
          sameRun++;
          if (sameRun > 4) {
            break;
          }
        }
        i++;
      }

      chunks.push({
        offset: start,
        data: uint8ToBase64(modBytes.subarray(start, end)),
      });
    } else {
      i++;
    }
  }

  const expectedSha256 = await computeSha256Hex(modBytes);
  const checksum32LE = computeChecksum32LE(modBytes);
  const spec = VARIANT_SPECS[variant];

  return {
    variant,
    romFileName: spec.romFileName,
    oledDisplay: spec.oledDisplay,
    expectedSha256,
    expectedSize: modBytes.length,
    changedBytes,
    checksum32LE,
    chunks,
  };
}

export async function applyPatchToBase(
  baseBytes: Uint8Array,
  manifest: PatchManifest,
  variant: VariantKey,
): Promise<{
  patchedBytes: Uint8Array;
  baseSha256: string;
  outputSha256: string;
  checksum32LE: string;
  romFileName: string;
  matchesPublishedHash: boolean;
}> {
  const entry = manifest.variants[variant];
  if (!entry) {
    throw new Error(`Variant ${variant} is not present in the loaded patch manifest.`);
  }

  if (manifest.baseRom.size > 0 && baseBytes.length !== manifest.baseRom.size) {
    throw new Error('SIZE_MISMATCH');
  }

  const baseSha256 = await computeSha256Hex(baseBytes);
  if (manifest.baseRom.sha256 && baseSha256 !== manifest.baseRom.sha256.toUpperCase()) {
    throw new Error('BASE_MISMATCH');
  }

  const patchedBytes = new Uint8Array(baseBytes.length);
  patchedBytes.set(baseBytes);

  for (const chunk of entry.chunks) {
    const patchSlice = base64ToUint8(chunk.data);
    if (chunk.offset < 0 || chunk.offset + patchSlice.length > patchedBytes.length) {
      throw new Error('Patch offset out of bounds.');
    }
    patchedBytes.set(patchSlice, chunk.offset);
  }

  const outputSha256 = await computeSha256Hex(patchedBytes);
  const checksum32LE = computeChecksum32LE(patchedBytes);

  if (entry.expectedSha256 && outputSha256 !== entry.expectedSha256.toUpperCase()) {
    throw new Error('OUTPUT_MISMATCH');
  }

  const publishedHash = VARIANT_SPECS[variant].sha256.toUpperCase();

  return {
    patchedBytes,
    baseSha256,
    outputSha256,
    checksum32LE,
    romFileName: entry.romFileName || VARIANT_SPECS[variant].romFileName,
    matchesPublishedHash: outputSha256 === publishedHash,
  };
}

export function hexToUint8(hex: string): Uint8Array {
  const clean = hex.replace(/^0x/i, '').replace(/\s+/g, '');
  if (clean.length % 2 !== 0) {
    throw new Error('Invalid hex byte string length in patch chunk.');
  }
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

export function isValidPatchManifest(obj: unknown): obj is PatchManifest {
  if (!obj || typeof obj !== 'object') return false;
  const candidate = obj as Partial<PatchManifest>;
  return Boolean(
    candidate.schemaVersion &&
      candidate.baseRom &&
      typeof candidate.baseRom.size === 'number' &&
      typeof candidate.baseRom.sha256 === 'string' &&
      candidate.variants &&
      typeof candidate.variants === 'object',
  );
}

interface LegacyAntigravityBuild {
  id?: string;
  filename?: string;
  outputSha256?: string;
  totalPatchedBytes?: number;
  chunks?: [string | number, string][];
}

interface LegacyAntigravityManifest {
  device?: string;
  baseFirmware?: string;
  baseSize?: number;
  baseSha256?: string;
  builds?: LegacyAntigravityBuild[];
}

export function normalizePatchManifest(raw: unknown): PatchManifest | null {
  if (isValidPatchManifest(raw)) {
    return raw;
  }

  if (!raw || typeof raw !== 'object') return null;
  const legacy = raw as LegacyAntigravityManifest;
  if (
    typeof legacy.baseSize !== 'number' ||
    typeof legacy.baseSha256 !== 'string' ||
    !Array.isArray(legacy.builds)
  ) {
    return null;
  }

  const variants: Partial<Record<VariantKey, PatchVariantEntry>> = {};

  for (const b of legacy.builds) {
    const idText = `${b.id || ''} ${b.filename || ''}`;
    let key: VariantKey | null = null;
    if (/v?3\.\d+A\b|v?3\.\d+A[._]/i.test(idText)) key = 'A';
    else if (/v?3\.\d+B\b|v?3\.\d+B[._]/i.test(idText)) key = 'B';
    else if (/v?3\.\d+C\b|v?3\.\d+C[._]/i.test(idText)) key = 'C';
    if (!key || !Array.isArray(b.chunks)) continue;

    const convertedChunks: PatchChunk[] = b.chunks.map(([off, hexData]) => {
      const offset = typeof off === 'number' ? off : parseInt(String(off), 16);
      const bytes = hexToUint8(String(hexData));
      return {
        offset,
        data: uint8ToBase64(bytes),
      };
    });

    const spec = VARIANT_SPECS[key];
    variants[key] = {
      variant: key,
      romFileName: b.filename || spec.romFileName,
      oledDisplay: spec.oledDisplay,
      expectedSha256: (b.outputSha256 || spec.sha256).toUpperCase(),
      expectedSize: legacy.baseSize,
      changedBytes: typeof b.totalPatchedBytes === 'number' ? b.totalPatchedBytes : 0,
      checksum32LE: '0xFFFFFFFF',
      chunks: convertedChunks,
    };
  }

  if (Object.keys(variants).length === 0) {
    return null;
  }

  return {
    schemaVersion: 'dn-x1600-cfw-v3.4-normalized',
    generator: 'Antigravity / DN-X1600 CFW Compatible Manifest',
    createdAt: new Date().toISOString(),
    baseRom: {
      size: legacy.baseSize,
      sha256: legacy.baseSha256.toUpperCase(),
      fileName: legacy.baseFirmware,
    },
    variants,
  };
}

export function triggerFileDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
