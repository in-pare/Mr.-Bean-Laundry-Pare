/**
 * Mr. Bean Laundry Pare — Google Apps Script Backend
 *
 * Cara pakai:
 * 1. Buka Google Sheets baru, beri nama "Mr. Bean Laundry".
 * 2. Klik menu Ekstensi -> Apps Script.
 * 3. Hapus isi editor, tempel seluruh kode ini, lalu Simpan (Ctrl+S).
 * 4. Pilih fungsi "setupSheets" di toolbar atas, lalu klik Jalankan (Run) sekali
 *    untuk membuat 2 tab otomatis (Layanan & InfoUsaha) beserta data awal.
 * 5. Klik Terapkan (Deploy) -> Deployment baru -> Jenis: Aplikasi web.
 *    - Jalankan sebagai: Saya
 *    - Yang memiliki akses: Siapa saja (Anyone)
 * 6. Salin URL Web App (.../exec) lalu isi ke environment variable `VITE_APPS_SCRIPT_URL`.
 */

function setupSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  // 1. Tab Layanan (Daftar Harga)
  var layananSheet = ss.getSheetByName('Layanan') || ss.insertSheet('Layanan');
  if (layananSheet.getLastRow() === 0) {
    layananSheet.appendRow([
      'id',
      'nama',
      'kategori',
      'deskripsi',
      'harga',
      'mulaiDari',
      'satuan',
      'catatan',
      'estimasi',
      'tersedia'
    ]);
    layananSheet.appendRow([
      'cuci-setrika',
      'Cuci & Setrika Lengkap',
      'Kiloan',
      'Pakaian dicuci bersih, dijemur hingga harum alami, disetrika rapi, dan dilipat siap masuk lemari.',
      5000,
      'TIDAK',
      'kg',
      'Khusus pakaian (termasuk sarung bantal, kaus kaki & perlengkapan sholat). Tidak termasuk dalaman, selimut, dan sprei.',
      'Minimal 1 hari',
      'YA'
    ]);
    layananSheet.appendRow([
      'cuci-kering',
      'Cuci Kering',
      'Kiloan',
      'Pilihan praktis dan hemat untuk pakaian harian yang hanya perlu dicuci bersih dan dikeringkan tanpa setrika.',
      4000,
      'TIDAK',
      'kg',
      'Khusus pakaian (termasuk sarung bantal, kaus kaki & perlengkapan sholat). Tidak termasuk dalaman, selimut, dan sprei.',
      'Minimal 1 hari',
      'YA'
    ]);
    layananSheet.appendRow([
      'setrika-saja',
      'Setrika Saja',
      'Kiloan',
      'Hemat waktu di rumah — serahkan pakaian yang sudah dicuci kepada kami untuk disetrika licin, rapi, dan wangi.',
      3500,
      'TIDAK',
      'kg',
      'Khusus pakaian (termasuk sarung bantal, kaus kaki & perlengkapan sholat). Tidak termasuk dalaman, selimut, dan sprei.',
      'Sesuai antrean harian',
      'YA'
    ]);
    layananSheet.appendRow([
      'tambahan-dalaman',
      'Tambahan Dalaman',
      'Tambahan',
      'Dikenakan per 3 pcs untuk pakaian dalam yang disertakan pada cucian kiloan Anda.',
      1000,
      'TIDAK',
      '3 pcs',
      'Berlaku kelipatan setiap 3 pcs dalaman.',
      'Mengikuti cucian utama',
      'YA'
    ]);
    layananSheet.appendRow([
      'selimut-sprei',
      'Selimut / Sprei',
      'Tambahan',
      'Ditangani terpisah per lembar agar proses pencucian dan pengeringan lebih higienis, bersih, dan tidak apek.',
      8000,
      'YA',
      'lembar',
      'Tarif akhir menyesuaikan ukuran dan ketebalan bahan.',
      'Sesuai cuaca & kapasitas',
      'YA'
    ]);
    layananSheet.setFrozenRows(1);
  }

  // 2. Tab InfoUsaha (Profil, Jam Buka, Estimasi Cuaca & Kapasitas, Foto)
  var infoSheet = ss.getSheetByName('InfoUsaha') || ss.insertSheet('InfoUsaha');
  if (infoSheet.getLastRow() === 0) {
    infoSheet.appendRow(['kunci', 'nilai', 'keterangan']);
    infoSheet.appendRow(['namaUsaha', 'Mr. Bean Laundry Pare', 'Nama usaha']);
    infoSheet.appendRow(['tahunBerdiri', '2014', 'Tahun mulai beroperasi']);
    infoSheet.appendRow(['alamat', 'Jl. Langkat No.4, Singgahan, Pelem, Kec. Pare, Kabupaten Kediri, Jawa Timur 64213', 'Alamat lengkap']);
    infoSheet.appendRow(['mapsUrl', 'https://maps.app.goo.gl/PZeHP8cWTBZJrmVC7', 'Link Google Maps']);
    infoSheet.appendRow(['teleponDisplay', '0852-5918-3242', 'Nomor telepon tampil di layar']);
    infoSheet.appendRow(['waNumber', '6285259183242', 'Nomor WA format internasional (tanpa +)']);
    infoSheet.appendRow(['jamBuka', '06.00 – 21.00 WIB', 'Jam operasional']);
    infoSheet.appendRow(['hariBuka', 'Setiap hari (libur Idul Fitri & Idul Adha)', 'Hari buka']);
    infoSheet.appendRow(['statusCuacaHariIni', 'Hujan / penuh: 2–3 hari', 'Ubah sesuai kondisi hari ini']);
    infoSheet.appendRow(['estimasiHariIni', 'Minimal 1 hari', 'Estimasi selesai saat ini']);
    infoSheet.appendRow(['infoAntarJemput', 'Saat ini kami fokus melayani pengantaran dan pengambilan langsung di lokasi. Dengan begitu, seluruh perhatian kami tertuju pada ketelitian proses cuci, jemur, hingga lipat agar hasilnya maksimal untuk Anda.', 'Penjelasan layanan di lokasi']);
    infoSheet.appendRow(['infoEstimasiCuaca', 'Pada cuaca cerah dan antrean normal, pengerjaan minimal 1 hari (umumnya selesai besok sore sekitar pukul 16.00 – malam). Karena pengeringan dilakukan secara alami di bawah sinar matahari dan kapasitas harian dijaga agar tetap rapi, estimasi saat musim hujan atau antrean penuh adalah 2–3 hari.', 'Penjelasan estimasi cuaca & kapasitas']);
    infoSheet.appendRow(['pengumuman', '', 'Opsional: isi jika ada info libur/antrean padat']);
    infoSheet.appendRow(['logoUrl', '', 'Opsional: link Drive/gambar logo (set akses: Siapa saja yang memiliki link)']);
    infoSheet.appendRow(['fotoDepanUrl', '', 'Opsional: link foto tampak depan rumah / plang (4:3)']);
    infoSheet.appendRow(['fotoHasilUrl', '', 'Opsional: link foto hasil lipatan / rak cucian (4:3)']);
    infoSheet.appendRow(['fotoAreaUrl', '', 'Opsional: link foto area terima / timbangan (4:3)']);
    infoSheet.setFrozenRows(1);
  }
}

function toBool(value) {
  if (typeof value === 'boolean') return value;
  var str = String(value || '').trim().toUpperCase();
  return str === 'YA' || str === 'TRUE' || str === 'YES' || str === '1';
}

function toPrice(value) {
  if (value === '' || value === null || value === undefined) return null;
  var digits = String(value).replace(/[^\d]/g, '');
  if (!digits) return null;
  return Number(digits);
}

function getServices(ss) {
  var sheet = ss.getSheetByName('Layanan');
  if (!sheet || sheet.getLastRow() < 2) return [];
  var rows = sheet.getDataRange().getValues();
  var headers = rows[0].map(function (h) { return String(h).trim(); });
  var list = [];

  for (var i = 1; i < rows.length; i++) {
    var row = rows[i];
    var obj = {};
    for (var j = 0; j < headers.length; j++) {
      obj[headers[j]] = row[j];
    }
    if (!String(obj.nama || '').trim()) continue;
    list.push({
      id: String(obj.id || ('svc-' + i)).trim(),
      nama: String(obj.nama).trim(),
      kategori: String(obj.kategori || 'Kiloan').trim(),
      deskripsi: String(obj.deskripsi || '').trim(),
      harga: toPrice(obj.harga),
      mulaiDari: toBool(obj.mulaiDari),
      satuan: String(obj.satuan || 'kg').trim(),
      catatan: String(obj.catatan || '').trim(),
      estimasi: String(obj.estimasi || '').trim(),
      tersedia: obj.tersedia === '' ? true : toBool(obj.tersedia)
    });
  }
  return list;
}

function getInfo(ss) {
  var sheet = ss.getSheetByName('InfoUsaha');
  if (!sheet || sheet.getLastRow() < 2) return {};
  var rows = sheet.getDataRange().getValues();
  var info = {};
  for (var i = 1; i < rows.length; i++) {
    var key = String(rows[i][0] || '').trim();
    if (!key) continue;
    info[key] = String(rows[i][1] !== undefined && rows[i][1] !== null ? rows[i][1] : '').trim();
  }
  return info;
}

function doGet(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var payload = {
    services: getServices(ss),
    info: getInfo(ss),
    updatedAt: new Date().toISOString()
  };

  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
