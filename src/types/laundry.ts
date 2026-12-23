export interface LaundryService {
  id: string;
  nama: string;
  kategori: string;
  deskripsi: string;
  harga: number | null;
  mulaiDari: boolean;
  satuan: string;
  catatan: string;
  estimasi: string;
  tersedia: boolean;
}

export interface LaundryInfo {
  namaUsaha: string;
  tahunBerdiri: string;
  alamat: string;
  mapsUrl: string;
  teleponDisplay: string;
  waNumber: string;
  jamBuka: string;
  hariBuka: string;
  infoAntarJemput: string;
  infoEstimasiCuaca: string;
  statusCuacaHariIni: string;
  estimasiHariIni: string;
  pengumuman: string;
  logoUrl: string;
  fotoDepanUrl: string;
  fotoHasilUrl: string;
  fotoAreaUrl: string;
}

export interface LaundryPayload {
  services: LaundryService[];
  info: LaundryInfo;
  updatedAt?: string;
}
