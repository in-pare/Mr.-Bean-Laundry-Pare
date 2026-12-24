import { useState } from 'react';
import {
  BellOff,
  Building2,
  CalendarDays,
  ChevronDown,
  Clock,
  CloudSun,
  MapPin,
  QrCode,
  Scale,
} from 'lucide-react';
import { FaqGuideIllustration } from './Illustrations';

interface FaqItem {
  question: string;
  answer: string;
  icon: typeof Clock;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    icon: Clock,
    question:
      'Kapan waktu terbaik untuk mengantar cucian di Mr. Bean Laundry Pare?',
    answer:
      'Kami sangat menyarankan mengantar cucian pada pagi hari maksimal pukul 09.00 WIB agar langsung masuk antrean pertama, mendapat sinar matahari penuh, dan lebih cepat kering serta selesai.',
  },
  {
    icon: Scale,
    question: 'Berapa harga laundry kiloan dan apakah ada minimal berat?',
    answer:
      'Cuci & Setrika Lengkap Rp5.000/kg, Cuci Kering Rp4.000/kg, dan Setrika Saja Rp3.500/kg (khusus pakaian, termasuk sarung bantal, kaus kaki, dan perlengkapan sholat). Tambahan dalaman Rp1.000 per 3 pcs serta selimut/sprei minimal Rp8.000 per lembar. Cucian di bawah 1 kg tetap bisa dilayani selama tidak terlalu sedikit, dan untuk pencucian terpisah 1 mesin khusus per pelanggan berlaku minimal 4 kg.',
  },
  {
    icon: CloudSun,
    question: 'Berapa lama estimasi cucian selesai?',
    answer:
      'Pada cuaca cerah dan antrean normal, estimasi selesai minimal 1 hari (umumnya besok sore sekitar pukul 16.00 – malam). Saat antrean sepi dan cucian masuk pagi, kadang bisa selesai malam di hari yang sama. Pada musim hujan atau antrean penuh, estimasi pengerjaan 2–3 hari.',
  },
  {
    icon: QrCode,
    question: 'Bisa bayar pakai QRIS dan kapan harus membayar?',
    answer:
      'Bisa. Kami menerima pembayaran Tunai maupun QRIS, dan pembayaran dilakukan saat pengambilan cucian. Tidak ada denda batas waktu simpan bagi anak kos maupun pekerja, namun tetap disarankan diambil segera setelah selesai agar pakaian tetap segar.',
  },
  {
    icon: BellOff,
    question: 'Bagaimana cara mengetahui cucian sudah selesai?',
    answer:
      'Pelanggan dapat datang langsung mengambil cucian sesuai estimasi waktu yang disepakati saat pengantaran. Apabila masih ragu, silakan konfirmasi terlebih dahulu melalui WhatsApp 0852-5918-3242.',
  },
  {
    icon: MapPin,
    question:
      'Apakah Mr. Bean Laundry Pare menyediakan layanan antar jemput?',
    answer:
      'Saat ini belum tersedia layanan kurir antar jemput sendiri. Cucian diantar dan diambil langsung di Jl. Langkat No.4, Singgahan, Pelem, Pare (kawasan Kampung Inggris Barat, dekat Masjid Al-Jihad Singgahan).',
  },
  {
    icon: Building2,
    question:
      'Apakah menerima kerja sama lembaga kursus, asrama, atau layanan khusus lainnya?',
    answer:
      'Kami melayani anak kos, pelajar Kampung Inggris, pekerja mess, warga desa sekitar, serta terbuka untuk kerja sama rutin lembaga kursus atau asrama. Untuk kebutuhan khusus atau layanan di luar daftar pakaian kiloan, silakan tanyakan langsung melalui WhatsApp atau saat datang ke lokasi.',
  },
  {
    icon: CalendarDays,
    question: 'Kapan jadwal buka dan hari libur Mr. Bean Laundry Pare?',
    answer:
      'Buka setiap hari pukul 06.00 – 21.00 WIB dan libur saat Hari Raya Idul Fitri serta Idul Adha.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-11 sm:py-20 bg-[#F6FBFF] border-t border-[#CCE6F6]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Engaging Visual Sidebar Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 text-center lg:text-left">
            <div className="flex justify-center lg:justify-start mb-4">
              <FaqGuideIllustration />
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[#0369A1] mb-1">
              Pertanyaan umum
            </p>
            <h2 className="font-display text-[1.5rem] sm:text-3xl font-bold tracking-tight leading-tight text-[#0F172A]">
              Info lengkap &amp; aturan detail
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed max-w-sm mx-auto lg:mx-0">
              Jawaban singkat seputar berat minimal, aturan mesin, QRIS, hingga
              jam antar terbaik.
            </p>
          </div>

          {/* Icon-Rich Accordion */}
          <div className="lg:col-span-8 space-y-2.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const Icon = item.icon;
              return (
                <div
                  key={item.question}
                  className={`rounded-2xl bg-[#FFFFFF] border-2 overflow-hidden transition-colors ${
                    isOpen ? 'border-[#0369A1]/45' : 'border-[#CCE6F6]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-3.5 py-3 sm:px-5 sm:py-4 text-left flex items-center justify-between gap-3 hover:bg-[#F6FBFF] transition-colors"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#0369A1] text-white'
                            : 'bg-[#EAF6FE] text-[#0369A1]'
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="font-display text-sm sm:text-base font-bold text-[#0F172A] leading-snug">
                        {item.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 sm:w-5 sm:h-5 text-[#0369A1] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 sm:px-5 sm:pb-4 pt-0 text-xs sm:text-sm text-[#334155] leading-relaxed border-t border-[#EAF6FE]">
                      <p className="pt-3 pl-0 sm:pl-12">{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
