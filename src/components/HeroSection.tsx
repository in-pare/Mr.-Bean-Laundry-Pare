import {
  ArrowDown,
  Clock,
  CloudSun,
  Shirt,
  Store,
} from 'lucide-react';
import type { LaundryInfo } from '../types/laundry';
import { buildWhatsAppUrl } from '../data/defaultData';
import { HeroWashingIllustration } from './Illustrations';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  info: LaundryInfo;
}

export function HeroSection({ info }: HeroSectionProps) {
  const waUrl = buildWhatsAppUrl(
    info.waNumber,
    'Halo Mr. Bean Laundry Pare, saya mau antar cucian hari ini. Apakah slot masih tersedia?'
  );

  return (
    <section
      id="beranda"
      className="pt-4 pb-10 sm:pt-10 sm:pb-14 lg:pt-14 lg:pb-18 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {info.pengumuman && (
          <div className="mb-4 px-4 py-2.5 rounded-xl bg-[#EAF6FE] border border-[#CCE6F6] text-xs sm:text-sm text-[#0C4A6E] font-medium">
            {info.pengumuman}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
          {/* Illustration shown FIRST on mobile — compact so headline + price fit above fold */}
          <div className="order-first lg:order-last lg:col-span-6 anim-rise-in">
            <div className="max-w-[200px] sm:max-w-[330px] lg:max-w-[430px] mx-auto">
              <HeroWashingIllustration />
            </div>
          </div>

          {/* Copy Column — punchy, visual, minimal prose */}
          <div className="order-last lg:order-first lg:col-span-6 text-center lg:text-left anim-rise-in">
            <p className="text-xs sm:text-sm font-semibold text-[#0369A1] mb-2">
              Kampung Inggris Barat, Pare, Kediri · Sejak {info.tahunBerdiri}
            </p>

            <h1 className="font-display font-bold text-[#0F172A] tracking-tight leading-[1.12] text-[clamp(1.65rem,4.4vw,3.45rem)] max-w-lg mx-auto lg:mx-0">
              Cucian bersih, harum, &amp; rapi setiap hari.
            </h1>

            {/* Clean two-item price strip without orphan middle dot on mobile */}
            <div className="mt-3 flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-xs sm:text-base font-semibold text-[#0369A1] tabular-nums">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <Shirt className="w-4 h-4 shrink-0" aria-hidden="true" />
                Cuci Setrika Rp5.000/kg
              </span>
              <span
                aria-hidden="true"
                className="hidden sm:inline text-[#9BD4F5]"
              >
                ·
              </span>
              <span className="whitespace-nowrap">
                Cuci Kering Rp4.000/kg
              </span>
            </div>

            <p className="hidden sm:block mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed max-w-md mx-auto lg:mx-0">
              Antar pagi maks. <strong className="text-[#0F172A]">09.00 WIB</strong>{' '}
              agar cepat diproses dan kering.
            </p>

            <div className="mt-5 sm:mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-5">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#0369A1] text-white text-sm sm:text-base font-semibold hover:bg-[#075985] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
              >
                <WhatsAppIcon className="w-[18px] h-[18px]" />
                <span>Tanya via WA</span>
              </a>

              <a
                href="#harga"
                className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[#0F172A] hover:text-[#0369A1] transition-colors border-b border-[#B2DAF2] hover:border-[#0369A1] pb-0.5 whitespace-nowrap"
              >
                <span>Daftar harga</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Compact 3-column key facts bar */}
        <div className="mt-8 sm:mt-14 pt-6 border-t border-[#CCE6F6] grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8">
          <div className="flex items-center sm:items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EAF6FE] border border-[#CCE6F6] flex items-center justify-center text-[#0369A1] shrink-0">
              <Clock className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-base sm:text-lg font-bold text-[#0F172A] tabular-nums leading-tight">
                {info.jamBuka}
              </p>
              <p className="text-xs sm:text-sm text-[#475569]">
                {info.hariBuka}
              </p>
            </div>
          </div>

          <div className="flex items-center sm:items-start gap-3 sm:border-l sm:border-[#CCE6F6] sm:pl-8">
            <div className="w-10 h-10 rounded-xl bg-[#EAF6FE] border border-[#CCE6F6] flex items-center justify-center text-[#0369A1] shrink-0">
              <CloudSun className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-base sm:text-lg font-bold text-[#0F172A] leading-tight">
                {info.estimasiHariIni}
              </p>
              <p className="text-xs sm:text-sm text-[#475569]">
                {info.statusCuacaHariIni}
              </p>
            </div>
          </div>

          <div className="flex items-center sm:items-start gap-3 sm:border-l sm:border-[#CCE6F6] sm:pl-8">
            <div className="w-10 h-10 rounded-xl bg-[#EAF6FE] border border-[#CCE6F6] flex items-center justify-center text-[#0369A1] shrink-0">
              <Store className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-base sm:text-lg font-bold text-[#0F172A] leading-tight">
                Antar &amp; ambil di lokasi
              </p>
              <p className="text-xs sm:text-sm text-[#475569]">
                Belum tersedia antar jemput
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
