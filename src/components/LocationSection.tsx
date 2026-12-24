import { useState } from 'react';
import {
  BookOpen,
  Building2,
  Check,
  ChevronDown,
  Clock,
  Coffee,
  Copy,
  Cross,
  ExternalLink,
  GraduationCap,
  Landmark,
  MapPin,
  Navigation,
  Phone,
  QrCode,
  Trees,
  Trophy,
} from 'lucide-react';
import type { LaundryInfo } from '../types/laundry';
import { buildWhatsAppUrl } from '../data/defaultData';
import { LogoSlot, PhotoSlot } from './MediaSlot';
import { WhatsAppIcon } from './WhatsAppIcon';
import { READY_PACK_PHOTO_URL } from '../data/mediaConfig';

interface LocationSectionProps {
  info: LaundryInfo;
}

interface LandmarkItem {
  place: string;
  distance: string;
  icon: typeof Landmark;
  tag?: 'Sejalan' | 'Satu arah';
}

interface LandmarkGroup {
  title: string;
  range: string;
  icon: typeof Landmark;
  items: LandmarkItem[];
}

const LANDMARK_GROUPS: LandmarkGroup[] = [
  {
    title: 'Dekat sekali',
    range: '100 – 300 m',
    icon: Landmark,
    items: [
      { place: 'Perempatan & Masjid Al-Jihad Singgahan', distance: 'Dekat', icon: Landmark },
      { place: 'HEC 1', distance: '±134 m', icon: GraduationCap, tag: 'Sejalan' },
      { place: 'Intense Center', distance: '±232 m', icon: GraduationCap, tag: 'Sejalan' },
      { place: 'Garlint', distance: '±290 m', icon: GraduationCap },
    ],
  },
  {
    title: 'Dekat area',
    range: '300 – 500 m',
    icon: Navigation,
    items: [
      { place: 'Kopiholic Kampung Inggris', distance: '±350 m', icon: Coffee },
      { place: 'Kursus Bahasa Arab Markaz', distance: '±370 m', icon: BookOpen },
      { place: 'BEC (Basic English Course)', distance: '±380 m', icon: GraduationCap },
      { place: 'HEC 2', distance: '±385 m', icon: GraduationCap },
      { place: 'Jago Bahasa', distance: '±395 m', icon: GraduationCap, tag: 'Sejalan' },
      { place: 'LC Office', distance: '±400 m', icon: GraduationCap, tag: 'Sejalan' },
      { place: 'Flip Education', distance: '±484 m', icon: GraduationCap },
    ],
  },
  {
    title: 'Jarak menengah',
    range: '500 m – 1 km',
    icon: Building2,
    items: [
      { place: 'Mr. Bob', distance: '±678 m', icon: GraduationCap },
      { place: 'FEE Center', distance: '±680 m', icon: Building2, tag: 'Sejalan' },
      { place: 'Kursus Bahasa Arab Markaz Arabiyah', distance: '±900 m', icon: BookOpen },
      { place: 'Tugu Garuda', distance: '±900 m', icon: Landmark },
      { place: 'RSUD Pare', distance: '±900 m', icon: Cross },
      { place: 'Kampung Arab Al-Azhar Pare', distance: '±1 km', icon: BookOpen },
    ],
  },
  {
    title: 'Radius luar',
    range: '1 – 1,5 km',
    icon: Navigation,
    items: [
      { place: 'Masjid Jami Imam Baidhowi', distance: '±1,14 km', icon: Landmark, tag: 'Satu arah' },
      { place: 'Pusat Kampung Inggris (Sungai Dam)', distance: '±1,5 km', icon: MapPin },
    ],
  },
  {
    title: 'Area luar',
    range: '1,5 – 2 km',
    icon: Trees,
    items: [
      { place: 'Taman Kilisuci', distance: '±1,75 km', icon: Trees },
      { place: 'Brilliant Kampung Inggris', distance: '±1,78 km', icon: GraduationCap },
      { place: 'Lapangan Tulungrejo', distance: '±1,8 km', icon: Trees },
      { place: 'Stadion Pare', distance: '±2 km', icon: Trophy },
    ],
  },
  {
    title: 'Lebih jauh',
    range: '> 2 km',
    icon: MapPin,
    items: [
      { place: 'Alun-Alun Tamrin Pare', distance: '±3,5 km', icon: MapPin },
    ],
  },
];

const ENTRANCE_GUIDE_PHOTO = import.meta.env.DEV
  ? '/assets/aistudio/36_Jl._Veteran_-_Google_Maps_page-0002_1dc116d0.jpg'
  : './assets/aistudio/36_Jl._Veteran_-_Google_Maps_page-0002_1dc116d0.jpg';

// Subtle decorative barcode pattern matching the ticket reference style
const BARCODE_WIDTHS = [2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 2, 3, 1, 2, 1];

export function LocationSection({ info }: LocationSectionProps) {
  const [copied, setCopied] = useState(false);
  const [landmarksOpen, setLandmarksOpen] = useState(false);

  const waUrl = buildWhatsAppUrl(
    info.waNumber,
    'Halo Mr. Bean Laundry Pare, saya mau tanya patokan arah ke lokasi laundry.'
  );

  const handleCopyAddress = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(info.alamat);
      } else {
        const helper = document.createElement('textarea');
        helper.value = info.alamat;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section
        id="lokasi"
        className="py-11 sm:py-20 bg-[#FFFFFF] border-t border-[#CCE6F6]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="mb-6 sm:mb-8">
            <p className="text-xs sm:text-sm font-semibold text-[#0369A1] mb-1">
              04. Lokasi &amp; kontak
            </p>
            <h2 className="font-display text-[1.5rem] sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight text-[#0F172A]">
              Kunjungi kami di Pare
            </h2>
          </div>

          {/* Ticket-Style Location & Contact Pass — two adjoining rounded stubs with true curved notch outline */}
          <div className="flex flex-col lg:flex-row items-stretch drop-shadow-[0_12px_28px_rgba(3,105,161,0.12)]">
            {/* Left / Top Light Stub (with diagonal stripe ONLY on this light half) */}
            <div className="lg:flex-1 rounded-t-3xl rounded-b-[20px] lg:rounded-l-3xl lg:rounded-r-[20px] bg-[#F6FBFF] border-2 border-[#9BD4F5] overflow-hidden flex flex-col">
              <div className="h-3 w-full ticket-stripe border-b border-[#CCE6F6]" />

              <div className="p-4 sm:p-7 flex-1 flex items-center">
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
                  <div className="space-y-3 text-xs sm:text-sm text-[#334155]">
                    <div className="flex items-start gap-2.5">
                      <span className="w-8 h-8 rounded-xl bg-[#FFFFFF] border border-[#CCE6F6] text-[#0369A1] flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                          Alamat
                        </p>
                        <p className="leading-snug text-[#0F172A] font-medium mt-0.5">
                          {info.alamat}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <span className="w-8 h-8 rounded-xl bg-[#FFFFFF] border border-[#CCE6F6] text-[#0369A1] flex items-center justify-center shrink-0">
                        <Clock className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                          Jam buka
                        </p>
                        <p className="text-[#0F172A] font-bold tabular-nums mt-0.5">
                          {info.jamBuka}
                        </p>
                        <p className="text-xs text-[#475569]">{info.hariBuka}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <span className="w-8 h-8 rounded-xl bg-[#FFFFFF] border border-[#CCE6F6] text-[#0369A1] flex items-center justify-center shrink-0">
                        <QrCode className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                          Pembayaran
                        </p>
                        <p className="text-[#0F172A] font-semibold mt-0.5">
                          Tunai &amp; QRIS
                        </p>
                        <p className="text-xs text-[#475569]">
                          Bayar saat pengambilan
                        </p>
                      </div>
                    </div>

                    <div className="pt-1 flex flex-wrap items-center gap-2">
                      <a
                        href={info.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#0369A1] text-white text-xs sm:text-sm font-semibold hover:bg-[#075985] active:scale-[0.98] transition-all whitespace-nowrap"
                      >
                        <ExternalLink
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>Google Maps</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFFFFF] text-[#0F172A] border border-[#CCE6F6] text-xs sm:text-sm font-semibold hover:border-[#0369A1]/50 transition-colors whitespace-nowrap"
                      >
                        {copied ? (
                          <>
                            <Check
                              className="w-3.5 h-3.5 text-[#0369A1] shrink-0"
                              aria-hidden="true"
                            />
                            <span>Disalin</span>
                          </>
                        ) : (
                          <>
                            <Copy
                              className="w-3.5 h-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Embedded Live Google Maps Preview */}
                  <div className="rounded-2xl overflow-hidden border border-[#CCE6F6] bg-[#EAF6FE] aspect-[4/3] sm:aspect-square lg:aspect-[4/4]">
                    <iframe
                      title={`Peta lokasi ${info.namaUsaha}`}
                      src="https://maps.google.com/maps?q=-7.751916,112.178512&z=16&output=embed"
                      className="w-full h-full border-0 block"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Perforated Tear Seam right in the pinched curve */}
            <div
              aria-hidden="true"
              className="mx-6 border-t-2 border-dashed border-[#9BD4F5] lg:mx-0 lg:my-6 lg:border-t-0 lg:border-l-2"
            />

            {/* Right / Bottom Solid Blue Ticket Stub (no stripe on top!) */}
            <div className="relative lg:w-[340px] shrink-0 rounded-t-[20px] rounded-b-3xl lg:rounded-l-[20px] lg:rounded-r-3xl bg-[#0369A1] border-2 border-[#0369A1] text-white p-5 sm:p-7 flex flex-col justify-between gap-5 overflow-hidden">
              {/* Subtle decorative background circles echoing ticket reference */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                <span className="absolute -top-10 -right-10 w-36 h-36 rounded-full border-[14px] border-white/10" />
                <span className="absolute bottom-12 -right-8 w-24 h-24 rounded-full border-[10px] border-white/10" />
              </div>

              <div className="relative z-10">
                <p className="font-mono text-[11px] uppercase tracking-widest text-sky-100">
                  WhatsApp &amp; telepon
                </p>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 block font-display text-2xl sm:text-[1.75rem] font-bold tracking-tight hover:text-sky-100 transition-colors tabular-nums leading-tight"
                >
                  {info.teleponDisplay}
                </a>
                <p className="mt-1.5 text-xs text-sky-100/90 leading-relaxed">
                  Tanya antrean hari ini, patokan arah, atau ketersediaan slot.
                </p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FFFFFF] text-[#0369A1] text-xs sm:text-sm font-bold hover:bg-sky-50 transition-colors whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-[18px] h-[18px]" />
                    <span>Chat WA</span>
                  </a>
                  <a
                    href={`tel:${info.teleponDisplay.replace(/[^\d+]/g, '')}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#075985] text-white border border-white/25 text-xs sm:text-sm font-semibold hover:bg-[#0F172A] transition-colors whitespace-nowrap"
                  >
                    <Phone
                      className="w-[18px] h-[18px] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Telepon</span>
                  </a>
                </div>
              </div>

              {/* Minimalist ticket barcode footer */}
              <div className="relative z-10 pt-4 border-t border-dashed border-white/25 flex items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] tracking-widest uppercase text-sky-100/80">
                    Est. {info.tahunBerdiri}
                  </p>
                  <p className="font-mono text-xs font-medium tracking-wider text-white">
                    PARE · KEDIRI
                  </p>
                </div>
                <div
                  aria-hidden="true"
                  className="flex items-stretch gap-[2px] h-7 opacity-85"
                >
                  {BARCODE_WIDTHS.map((w, i) => (
                    <span
                      key={i}
                      style={{ width: `${w * 2}px` }}
                      className="bg-white rounded-[1px]"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Collapsible Landmarks Card (like FAQ, closed by default for cleaner mobile) */}
          <div className="mt-4 sm:mt-5 rounded-2xl bg-[#F6FBFF] border-2 border-[#CCE6F6] overflow-hidden">
            <button
              type="button"
              onClick={() => setLandmarksOpen((prev) => !prev)}
              aria-expanded={landmarksOpen}
              className="w-full px-4 py-3.5 sm:px-6 sm:py-4 text-left flex items-center justify-between gap-3 hover:bg-[#EAF6FE]/70 transition-colors"
            >
              <span className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    landmarksOpen
                      ? 'bg-[#0369A1] text-white'
                      : 'bg-[#FFFFFF] border border-[#CCE6F6] text-[#0369A1]'
                  }`}
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-sm sm:text-base font-bold text-[#0F172A] leading-snug">
                    Patokan arah &amp; jarak terdekat
                  </span>
                  <span className="block text-[11px] sm:text-xs text-[#475569]">
                    Dekat Garlint, Kopiholic, BEC, Flip, FEE Center, Markaz &amp;
                    Masjid Jami Imam Baidhowi
                  </span>
                </span>
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#0369A1] shrink-0 transition-transform duration-200 ${
                  landmarksOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {landmarksOpen && (
              <div className="px-4 pb-4 sm:px-6 sm:pb-5 pt-3.5 border-t border-[#CCE6F6] space-y-4">
                {/* Visual Entrance Guide: Jl. Veteran -> Jl. Langkat */}
                <figure className="rounded-2xl bg-[#FFFFFF] border border-[#CCE6F6] overflow-hidden grid grid-cols-1 md:grid-cols-12 items-center">
                  <div className="md:col-span-7 aspect-[16/10] overflow-hidden bg-[#EAF6FE]">
                    <img
                      src={ENTRANCE_GUIDE_PHOTO}
                      alt="Belokan dari Jl. Veteran ke kiri (barat) menuju Jl. Langkat dengan patokan papan LC Office"
                      loading="lazy"
                      className="w-full h-full object-cover scale-[1.07]"
                    />
                  </div>
                  <figcaption className="md:col-span-5 p-4 sm:p-5 space-y-1.5">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-widest text-[#0369A1]">
                      Akses masuk dari Jl. Veteran
                    </p>
                    <p className="font-display text-base sm:text-lg font-bold text-[#0F172A] leading-snug">
                      Belok kiri (barat) ke Jl. Langkat
                    </p>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                      Dari arah <strong className="text-[#0F172A]">Tugu Garuda</strong>,
                      masuk ke kiri tepat di patokan papan{' '}
                      <strong className="text-[#0F172A]">LC Office (masuk 350 m)</strong>{' '}
                      menuju Jl. Langkat No.4.
                    </p>
                  </figcaption>
                </figure>

                {/* Individual Landmarks Grouped by Distance Band */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-stretch">
                  {LANDMARK_GROUPS.map((group) => {
                    const GroupIcon = group.icon;
                    return (
                      <div
                        key={group.range}
                        className="rounded-xl bg-[#FFFFFF] border border-[#CCE6F6] p-3.5 sm:p-4 flex flex-col gap-2.5"
                      >
                        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#EAF6FE]">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="w-7 h-7 rounded-lg bg-[#EAF6FE] text-[#0369A1] flex items-center justify-center shrink-0">
                              <GroupIcon className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                            <h3 className="font-display text-sm font-bold text-[#0F172A] truncate">
                              {group.title}
                            </h3>
                          </div>
                          <span className="font-mono text-[11px] font-medium text-[#0369A1] tabular-nums shrink-0">
                            {group.range}
                          </span>
                        </div>

                        <ul className="space-y-2">
                          {group.items.map((item) => {
                            const Icon = item.icon;
                            return (
                              <li
                                key={item.place}
                                className="flex items-start justify-between gap-2.5 text-xs sm:text-[13px]"
                              >
                                <span className="flex items-start gap-2 min-w-0 text-[#334155]">
                                  <Icon
                                    className="w-3.5 h-3.5 text-[#0369A1] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span className="leading-snug flex flex-wrap items-center gap-1.5">
                                    <span>{item.place}</span>
                                    {item.tag && (
                                      <span className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-[#EAF6FE] border border-[#9BD4F5] text-[#0369A1] text-[10px] font-semibold leading-none whitespace-nowrap">
                                        {item.tag}
                                      </span>
                                    )}
                                  </span>
                                </span>
                                <span className="font-semibold text-[#0369A1] tabular-nums whitespace-nowrap shrink-0 text-[11px] sm:text-xs">
                                  {item.distance}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Compact Gallery */}
          <div className="mt-5 sm:mt-8 rounded-3xl bg-[#F6FBFF] border-2 border-[#CCE6F6] p-4 sm:p-7">
            <div className="mb-4">
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A]">
                Galeri lokasi &amp; hasil
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
              <PhotoSlot
                src={info.fotoDepanUrl}
                alt={`Foto tampak depan ${info.namaUsaha} di Jl. Langkat No.4, Singgahan, Pare`}
                label="Tampak depan (Google Maps)"
                hint="Jl. Langkat No.4, Singgahan"
                objectPositionClass="object-right"
              />
              <PhotoSlot
                src={info.fotoAreaUrl}
                alt="Foto timbangan digital Mr. Bean Laundry Pare"
                label="Timbangan digital"
                hint="Timbang terbuka di lokasi"
                objectPositionClass="object-bottom"
              />
              <PhotoSlot
                src={info.fotoHasilUrl}
                alt="Foto hasil cucian bersih dan terlipat rapi Mr. Bean Laundry Pare"
                label="Hasil lipatan rapi"
                hint="Bersih, wangi & siap masuk lemari"
              />
              <PhotoSlot
                src={READY_PACK_PHOTO_URL}
                alt="Foto cucian selesai terbungkus plastik rapi dan diberi label nama pelanggan"
                label="Siap ambil & berlabel nama"
                hint="Terbungkus rapi, tidak tertukar"
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t-2 border-[#CCE6F6] bg-[#F6FBFF] pt-10 pb-7 sm:pt-12 sm:pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Brand Column */}
            <div className="sm:col-span-2 lg:col-span-5">
              <a
                href="#beranda"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-3 group"
              >
                <span className="bg-[#FFFFFF] border border-[#CCE6F6] rounded-xl p-1.5 inline-flex items-center justify-center shrink-0">
                  <LogoSlot
                    src={info.logoUrl}
                    alt={`Logo ${info.namaUsaha}`}
                    className="h-9 w-auto"
                  />
                </span>
                <div>
                  <p className="font-display text-lg font-bold text-[#0F172A] leading-tight group-hover:text-[#0369A1] transition-colors">
                    {info.namaUsaha}
                  </p>
                  <p className="text-xs font-medium text-[#0369A1]">
                    Kampung Inggris Barat · Pare, Kediri
                  </p>
                </div>
              </a>

              <p className="mt-3.5 text-xs sm:text-sm text-[#475569] leading-relaxed max-w-sm">
                Usaha rumahan keluarga independen sejak{' '}
                <strong className="font-semibold text-[#0F172A]">
                  22 Juli 2014
                </strong>
                . Bersih tuntas, wangi awet, lipatan rapi, dan jujur timbangan.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0369A1] text-white text-xs font-semibold hover:bg-[#075985] transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Chat WA</span>
                </a>
                <a
                  href={info.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFFFFF] text-[#0F172A] border border-[#CCE6F6] text-xs font-semibold hover:border-[#0369A1]/50 transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#0369A1] shrink-0" aria-hidden="true" />
                  <span>Buka Maps</span>
                </a>
              </div>
            </div>

            {/* Navigation Column — tidy 2-column grid on mobile */}
            <div className="lg:col-span-3">
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#0369A1] mb-3">
                Navigasi
              </h3>
              <nav
                aria-label="Navigasi footer"
                className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-2.5 text-sm text-[#334155]"
              >
                <a href="#harga" className="hover:text-[#0369A1] transition-colors py-0.5">
                  Daftar harga
                </a>
                <a href="#info" className="hover:text-[#0369A1] transition-colors py-0.5">
                  Alur &amp; aturan
                </a>
                <a href="#profil" className="hover:text-[#0369A1] transition-colors py-0.5">
                  Profil &amp; pelanggan
                </a>
                <a href="#faq" className="hover:text-[#0369A1] transition-colors py-0.5">
                  FAQ lengkap
                </a>
                <a href="#lokasi" className="hover:text-[#0369A1] transition-colors py-0.5">
                  Lokasi &amp; peta
                </a>
              </nav>
            </div>

            {/* Contact & Hours Column */}
            <div className="lg:col-span-4">
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#0369A1] mb-3">
                Kontak &amp; jam buka
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-[#334155]">
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-[#0369A1] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="leading-snug">{info.alamat}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock
                    className="w-4 h-4 text-[#0369A1] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#0F172A] tabular-nums">
                      {info.jamBuka}
                    </p>
                    <p className="text-xs text-[#475569]">{info.hariBuka}</p>
                  </div>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone
                    className="w-4 h-4 text-[#0369A1] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#0F172A] hover:text-[#0369A1] transition-colors tabular-nums"
                  >
                    {info.teleponDisplay}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="mt-8 pt-5 border-t border-[#CCE6F6] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#64748B]">
            <p>
              &copy; {new Date().getFullYear()} {info.namaUsaha}. Satu lokasi di
              Pare, Kabupaten Kediri.
            </p>
            <p>Tunai &amp; QRIS · Bayar saat pengambilan</p>
          </div>
        </div>
      </footer>
    </>
  );
}
