import type { LaundryPayload } from '../types/laundry';
import { DEFAULT_MEDIA_CONFIG } from './mediaConfig';

export const DEFAULT_LAUNDRY_DATA: LaundryPayload = {
  info: {
    namaUsaha: 'Mr. Bean Laundry Pare',
    tahunBerdiri: '2014',
    alamat:
      'Jl. Langkat No.4, Singgahan, Pelem, Kec. Pare, Kabupaten Kediri, Jawa Timur 64213',
    mapsUrl: 'https://maps.app.goo.gl/PZeHP8cWTBZJrmVC7',
    teleponDisplay: '0852-5918-3242',
    waNumber: '6285259183242',
    jamBuka: '06.00 – 21.00 WIB',
    hariBuka: 'Setiap hari (libur Idul Fitri & Idul Adha)',
    infoAntarJemput:
      'Saat ini kami fokus melayani pengantaran dan pengambilan langsung di lokasi. Dengan begitu, seluruh perhatian kami tertuju pada ketelitian proses cuci, jemur, hingga lipat agar hasilnya maksimal untuk Anda.',
    infoEstimasiCuaca:
      'Pada cuaca cerah dan antrean normal, pengerjaan minimal 1 hari (umumnya selesai besok sore sekitar pukul 16.00 – malam). Karena pengeringan dilakukan secara alami di bawah sinar matahari dan kapasitas harian dijaga agar tetap rapi, estimasi saat musim hujan atau antrean penuh adalah 2–3 hari.',
    statusCuacaHariIni: 'Hujan / penuh: 2–3 hari',
    estimasiHariIni: 'Minimal 1 hari',
    pengumuman: '',
    logoUrl: DEFAULT_MEDIA_CONFIG.logoUrl,
    fotoDepanUrl: DEFAULT_MEDIA_CONFIG.fotoDepanUrl,
    fotoHasilUrl: DEFAULT_MEDIA_CONFIG.fotoHasilUrl,
    fotoAreaUrl: DEFAULT_MEDIA_CONFIG.fotoAreaUrl,
  },
  services: [
    {
      id: 'cuci-setrika',
      nama: 'Cuci & Setrika Lengkap',
      kategori: 'Kiloan',
      deskripsi:
        'Pakaian dicuci bersih, dijemur hingga harum alami, disetrika rapi, dan dilipat siap masuk lemari.',
      harga: 5000,
      mulaiDari: false,
      satuan: 'kg',
      catatan:
        'Khusus pakaian (termasuk sarung bantal, kaus kaki & perlengkapan sholat). Tidak termasuk dalaman, selimut, dan sprei.',
      estimasi: 'Minimal 1 hari',
      tersedia: true,
    },
    {
      id: 'cuci-kering',
      nama: 'Cuci Kering',
      kategori: 'Kiloan',
      deskripsi:
        'Pilihan praktis dan hemat untuk pakaian harian yang hanya perlu dicuci bersih dan dikeringkan tanpa setrika.',
      harga: 4000,
      mulaiDari: false,
      satuan: 'kg',
      catatan:
        'Khusus pakaian (termasuk sarung bantal, kaus kaki & perlengkapan sholat). Tidak termasuk dalaman, selimut, dan sprei.',
      estimasi: 'Minimal 1 hari',
      tersedia: true,
    },
    {
      id: 'setrika-saja',
      nama: 'Setrika Saja',
      kategori: 'Kiloan',
      deskripsi:
        'Hemat waktu di rumah — serahkan pakaian yang sudah dicuci kepada kami untuk disetrika licin, rapi, dan wangi.',
      harga: 3500,
      mulaiDari: false,
      satuan: 'kg',
      catatan:
        'Khusus pakaian (termasuk sarung bantal, kaus kaki & perlengkapan sholat). Tidak termasuk dalaman, selimut, dan sprei.',
      estimasi: 'Sesuai antrean harian',
      tersedia: true,
    },
    {
      id: 'tambahan-dalaman',
      nama: 'Tambahan Dalaman',
      kategori: 'Tambahan',
      deskripsi:
        'Dikenakan per 3 pcs untuk pakaian dalam yang disertakan pada cucian kiloan Anda.',
      harga: 1000,
      mulaiDari: false,
      satuan: '3 pcs',
      catatan: 'Berlaku kelipatan setiap 3 pcs dalaman.',
      estimasi: 'Mengikuti cucian utama',
      tersedia: true,
    },
    {
      id: 'selimut-sprei',
      nama: 'Selimut / Sprei',
      kategori: 'Tambahan',
      deskripsi:
        'Ditangani terpisah per lembar agar proses pencucian dan pengeringan lebih higienis, bersih, dan tidak apek.',
      harga: 8000,
      mulaiDari: true,
      satuan: 'lembar',
      catatan: 'Tarif akhir menyesuaikan ukuran dan ketebalan bahan.',
      estimasi: 'Sesuai cuaca & kapasitas',
      tersedia: true,
    },
  ],
};

export const formatRupiah = (amount: number): string =>
  `Rp${amount.toLocaleString('id-ID')}`;

export const buildWhatsAppUrl = (waNumber: string, message: string): string => {
  const cleanNumber = waNumber.replace(/[^\d]/g, '');
  const normalized = cleanNumber.startsWith('0')
    ? `62${cleanNumber.slice(1)}`
    : cleanNumber;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
};
