import {
  Ban,
  Clock,
  CloudRain,
  Droplets,
  MapPin,
  Shirt,
  Sparkles,
  Sun,
  Timer,
  WashingMachine,
} from 'lucide-react';
import type { LaundryInfo } from '../types/laundry';
import { buildWhatsAppUrl } from '../data/defaultData';
import { DropOffIllustration, WeatherLineIllustration } from './Illustrations';
import { WhatsAppIcon } from './WhatsAppIcon';

interface InfoRulesSectionProps {
  info: LaundryInfo;
}

const TIMELINE_STEPS = [
  {
    step: '01',
    time: '06.00 – 09.00',
    title: 'Antar pagi',
    hint: 'Masuk antrean pertama',
    icon: Clock,
    highlight: true,
  },
  {
    step: '02',
    time: '09.00 – 15.00',
    title: 'Cuci & jemur',
    hint: 'Sinar matahari penuh',
    icon: Sun,
    highlight: false,
  },
  {
    step: '03',
    time: 'Sore – Pagi',
    title: 'Setrika & lipat',
    hint: 'Rapi & wangi awet',
    icon: Sparkles,
    highlight: false,
  },
  {
    step: '04',
    time: 'Besok ±16.00',
    title: 'Ambil & bayar',
    hint: 'Bila sepi bisa lebih cepat',
    icon: Shirt,
    highlight: false,
  },
];

export function InfoRulesSection({ info }: InfoRulesSectionProps) {
  const checkSlotWaUrl = buildWhatsAppUrl(
    info.waNumber,
    'Halo Mr. Bean Laundry Pare, saya mau tanya perkiraan selesai jika saya antar cucian hari ini.'
  );

  return (
    <section
      id="info"
      className="py-11 sm:py-20 bg-[#F6FBFF] border-t border-[#CCE6F6]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 sm:mb-9">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#0369A1] mb-1">
              02. Alur &amp; ketentuan
            </p>
            <h2 className="font-display text-[1.5rem] sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight text-[#0F172A]">
              Antar pagi, beres lebih cepat
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#475569]">
            Alur singkat proses cucian Anda
          </p>
        </div>

        {/* Visual Timeline: Connected Horizontal on Desktop, Compact Vertical on Mobile */}
        <div className="rounded-3xl bg-[#FFFFFF] border-2 border-[#CCE6F6] p-4 sm:p-7 mb-5 sm:mb-6">
          <div className="relative">
            {/* Horizontal connecting line (desktop) */}
            <div
              className="hidden md:block absolute top-6 left-[12.5%] right-[12.5%] h-0.5 bg-[#B2DAF2]"
              aria-hidden="true"
            />
            {/* Vertical connecting line (mobile) */}
            <div
              className="md:hidden absolute top-5 bottom-5 left-5 w-0.5 bg-[#B2DAF2]"
              aria-hidden="true"
            />

            <ol className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-5 relative">
              {TIMELINE_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.step}
                    className="flex md:flex-col items-start md:items-center md:text-center gap-3.5 md:gap-2.5"
                  >
                    <span
                      className={`w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center shrink-0 relative z-10 border-2 ${
                        item.highlight
                          ? 'bg-[#0369A1] text-white border-[#0369A1]'
                          : 'bg-[#EAF6FE] text-[#0369A1] border-[#9BD4F5]'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 pt-0.5 md:pt-0">
                      <p className="text-[11px] font-bold text-[#0369A1] tabular-nums">
                        {item.time}
                      </p>
                      <h3 className="font-display text-sm sm:text-base font-bold text-[#0F172A] leading-tight mt-0.5">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#475569] mt-0.5">
                        {item.hint}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Two Compact Visual Cards — Zero redundant prose paragraphs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-stretch">
          <article className="flex flex-col rounded-3xl bg-[#FFFFFF] border-2 border-[#CCE6F6] p-4 sm:p-6">
            <div className="mb-3 flex justify-center">
              <div className="w-full max-w-[148px] sm:max-w-[180px]">
                <DropOffIllustration />
              </div>
            </div>

            <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] text-center">
              Antar &amp; ambil di lokasi
            </h3>

            <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#334155] flex-1">
              <li className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#EAF6FE] text-[#0369A1] flex items-center justify-center shrink-0">
                  <Ban className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span>Belum tersedia kurir antar jemput</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#EAF6FE] text-[#0369A1] flex items-center justify-center shrink-0">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span>Langsung ke Jl. Langkat No.4, Singgahan</span>
              </li>
            </ul>

            <a
              href={info.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 pt-3.5 border-t border-[#EAF6FE] inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0369A1] hover:text-[#075985] transition-colors"
            >
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Buka Google Maps</span>
            </a>
          </article>

          <article className="flex flex-col rounded-3xl bg-[#FFFFFF] border-2 border-[#CCE6F6] p-4 sm:p-6">
            <div className="mb-3 flex justify-center">
              <div className="w-full max-w-[148px] sm:max-w-[180px]">
                <WeatherLineIllustration />
              </div>
            </div>

            <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] text-center">
              Estimasi cuaca &amp; antrean
            </h3>

            <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#334155] flex-1">
              <li className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#EAF6FE] text-[#0369A1] flex items-center justify-center shrink-0">
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span>Normal &amp; cerah: minimal 1 hari</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#EAF6FE] text-[#0369A1] flex items-center justify-center shrink-0">
                  <CloudRain className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span>Hujan atau kapasitas penuh: 2–3 hari</span>
              </li>
            </ul>

            <a
              href={checkSlotWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 pt-3.5 border-t border-[#EAF6FE] inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0369A1] hover:text-[#075985] transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Cek antrean via WA</span>
            </a>
          </article>
        </div>

        {/* Natural, easy-to-read 3-item summary strip */}
        <div className="mt-4 sm:mt-5 rounded-2xl bg-[#EAF6FE] border border-[#9BD4F5] p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          <div className="flex items-start gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#FFFFFF] border border-[#CCE6F6] text-[#0369A1] flex items-center justify-center shrink-0">
              <WashingMachine className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold text-[#0F172A] leading-snug">
                Cuci terpisah per pelanggan
              </p>
              <p className="text-xs text-[#475569] mt-0.5">
                Untuk berat minimal 4 kg (1 mesin sendiri)
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 sm:border-l sm:border-[#B2DAF2] sm:pl-5">
            <span className="w-8 h-8 rounded-lg bg-[#FFFFFF] border border-[#CCE6F6] text-[#0369A1] flex items-center justify-center shrink-0">
              <Droplets className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold text-[#0F172A] leading-snug">
                Pakaian mudah luntur?
              </p>
              <p className="text-xs text-[#475569] mt-0.5">
                Beri tahu kami saat mengantar cucian
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 sm:border-l sm:border-[#B2DAF2] sm:pl-5">
            <span className="w-8 h-8 rounded-lg bg-[#FFFFFF] border border-[#CCE6F6] text-[#0369A1] flex items-center justify-center shrink-0">
              <Timer className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold text-[#0F172A] leading-snug">
                Waktu ambil fleksibel
              </p>
              <p className="text-xs text-[#475569] mt-0.5">
                Tanpa denda simpan cucian selesai
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
