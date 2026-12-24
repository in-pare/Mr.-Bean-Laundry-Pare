import type {
  LaundryInfo,
  LaundryPayload,
  LaundryService,
} from '../types/laundry';
import { DEFAULT_LAUNDRY_DATA } from '../data/defaultData';

/**
 * URL Web App Google Apps Script dibaca diam-diam dari environment variable
 * (`VITE_APPS_SCRIPT_URL`) — tidak pernah ditampilkan ke halaman publik.
 */
export function getAppsScriptUrl(): string {
  const envUrl = import.meta.env.VITE_APPS_SCRIPT_URL;
  return typeof envUrl === 'string' ? envUrl.trim() : '';
}

function normalizeServices(raw: unknown): LaundryService[] {
  if (!Array.isArray(raw)) return DEFAULT_LAUNDRY_DATA.services;
  const cleaned = raw
    .map((item, idx): LaundryService | null => {
      if (!item || typeof item !== 'object') return null;
      const obj = item as Record<string, unknown>;
      const nama = String(obj.nama ?? '').trim();
      if (!nama) return null;
      const rawPrice = obj.harga;
      let harga: number | null = null;
      if (typeof rawPrice === 'number' && Number.isFinite(rawPrice) && rawPrice > 0) {
        harga = rawPrice;
      } else if (typeof rawPrice === 'string') {
        const digits = rawPrice.replace(/[^\d]/g, '');
        if (digits) harga = Number(digits);
      }
      return {
        id: String(obj.id ?? `svc-${idx}`).trim(),
        nama,
        kategori: String(obj.kategori ?? 'Kiloan').trim(),
        deskripsi: String(obj.deskripsi ?? '').trim(),
        harga,
        mulaiDari: Boolean(obj.mulaiDari),
        satuan: String(obj.satuan ?? 'kg').trim(),
        catatan: String(obj.catatan ?? '').trim(),
        estimasi: String(obj.estimasi ?? '').trim(),
        tersedia: obj.tersedia === undefined ? true : Boolean(obj.tersedia),
      };
    })
    .filter((item): item is LaundryService => item !== null);
  return cleaned.length > 0 ? cleaned : DEFAULT_LAUNDRY_DATA.services;
}

/**
 * Ubah tautan Google Drive (file/d/..., open?id=..., uc?id=...) menjadi tautan gambar
 * langsung agar bisa tampil di tag <img>, dan perbaiki path relatif di GitHub Pages.
 */
export function normalizeImageUrl(raw: string): string {
  const url = raw.trim();
  if (!url) return '';

  // Google Drive: https://drive.google.com/file/d/FILE_ID/view?...
  const fileMatch = url.match(/drive\.google\.com\/(?:file\/)?d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch?.[1]) {
    return `https://drive.google.com/thumbnail?id=${fileMatch[1]}&sz=w1200`;
  }

  // Google Drive: open?id=... / uc?id=... / uc?export=view&id=...
  if (url.includes('drive.google.com')) {
    try {
      const parsed = new URL(url);
      const id = parsed.searchParams.get('id');
      if (id) {
        return `https://drive.google.com/thumbnail?id=${id}&sz=w1200`;
      }
    } catch {
      return url;
    }
  }

  // Pada build produksi (GitHub Pages subpath), ubah "/images/..." menjadi "./images/..."
  if (!import.meta.env.DEV && url.startsWith('/') && !url.startsWith('//')) {
    return `.${url}`;
  }

  return url;
}

function normalizeInfo(raw: unknown): LaundryInfo {
  const base = DEFAULT_LAUNDRY_DATA.info;
  if (!raw || typeof raw !== 'object') return base;
  const obj = raw as Record<string, unknown>;
  const pick = (key: keyof LaundryInfo): string => {
    const val = obj[key];
    return typeof val === 'string' && val.trim().length > 0 ? val.trim() : base[key];
  };
  const pickImage = (key: 'logoUrl' | 'fotoDepanUrl' | 'fotoHasilUrl' | 'fotoAreaUrl'): string => {
    const rawVal = obj[key];
    if (typeof rawVal === 'string' && rawVal.trim().length > 0) {
      return normalizeImageUrl(rawVal);
    }
    return normalizeImageUrl(base[key]);
  };
  return {
    namaUsaha: pick('namaUsaha'),
    tahunBerdiri: pick('tahunBerdiri'),
    alamat: pick('alamat'),
    mapsUrl: pick('mapsUrl'),
    teleponDisplay: pick('teleponDisplay'),
    waNumber: pick('waNumber'),
    jamBuka: pick('jamBuka'),
    hariBuka: pick('hariBuka'),
    infoAntarJemput: pick('infoAntarJemput'),
    infoEstimasiCuaca: pick('infoEstimasiCuaca'),
    statusCuacaHariIni: pick('statusCuacaHariIni'),
    estimasiHariIni: pick('estimasiHariIni'),
    pengumuman:
      typeof obj.pengumuman === 'string' ? obj.pengumuman.trim() : base.pengumuman,
    logoUrl: pickImage('logoUrl'),
    fotoDepanUrl: pickImage('fotoDepanUrl'),
    fotoHasilUrl: pickImage('fotoHasilUrl'),
    fotoAreaUrl: pickImage('fotoAreaUrl'),
  };
}

export async function fetchFromAppsScript(url: string): Promise<LaundryPayload> {
  const separator = url.includes('?') ? '&' : '?';
  const endpoint = `${url}${separator}action=all&t=${Date.now()}`;

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(endpoint, {
      method: 'GET',
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const json = (await response.json()) as Record<string, unknown>;
    return {
      services: normalizeServices(json.services),
      info: normalizeInfo(json.info),
      updatedAt:
        typeof json.updatedAt === 'string' ? json.updatedAt : new Date().toISOString(),
    };
  } finally {
    window.clearTimeout(timeout);
  }
}
