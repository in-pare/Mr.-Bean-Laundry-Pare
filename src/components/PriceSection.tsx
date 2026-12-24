import { useMemo, useState } from 'react';
import {
  AlertCircle,
  BedDouble,
  Calculator,
  Layers,
  Minus,
  PackagePlus,
  Plus,
  Shirt,
  Wind,
} from 'lucide-react';
import type { LaundryInfo, LaundryService } from '../types/laundry';
import { buildWhatsAppUrl, formatRupiah } from '../data/defaultData';
import { WhatsAppIcon } from './WhatsAppIcon';

function getServiceIcon(service: LaundryService) {
  const key = `${service.id} ${service.nama}`.toLowerCase();
  if (key.includes('selimut') || key.includes('sprei')) return BedDouble;
  if (key.includes('dalaman')) return PackagePlus;
  if (key.includes('kering')) return Wind;
  if (key.includes('setrika') && !key.includes('cuci')) return Layers;
  return Shirt;
}

interface PriceSectionProps {
  services: LaundryService[];
  info: LaundryInfo;
}

export function PriceSection({ services, info }: PriceSectionProps) {
  const mainServices = useMemo(
    () => services.filter((s) => s.kategori.trim().toLowerCase() !== 'tambahan'),
    [services]
  );

  const addonServices = useMemo(
    () => services.filter((s) => s.kategori.trim().toLowerCase() === 'tambahan'),
    [services]
  );

  const pricedMainServices = useMemo(
    () =>
      mainServices.filter((s) => s.tersedia && s.harga !== null && s.harga > 0),
    [mainServices]
  );

  const dalamanRate = useMemo(() => {
    const found = addonServices.find(
      (s) => s.id.includes('dalaman') || s.nama.toLowerCase().includes('dalaman')
    );
    return found?.harga ?? 1000;
  }, [addonServices]);

  const selimutRate = useMemo(() => {
    const found = addonServices.find(
      (s) =>
        s.id.includes('selimut') ||
        s.nama.toLowerCase().includes('selimut') ||
        s.nama.toLowerCase().includes('sprei')
    );
    return found?.harga ?? 8000;
  }, [addonServices]);

  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    () => pricedMainServices[0]?.id ?? 'cuci-setrika'
  );
  const [weightKg, setWeightKg] = useState<number>(3);
  const [dalamanPcs, setDalamanPcs] = useState<number>(0);
  const [selimutLembar, setSelimutLembar] = useState<number>(0);

  const activeService =
    pricedMainServices.find((s) => s.id === selectedServiceId) ??
    pricedMainServices[0];

  const mainSubtotal = activeService?.harga ? activeService.harga * weightKg : 0;
  const dalamanSubtotal =
    dalamanPcs > 0 ? Math.ceil(dalamanPcs / 3) * dalamanRate : 0;
  const selimutSubtotal = selimutLembar * selimutRate;
  const estimatedTotal = mainSubtotal + dalamanSubtotal + selimutSubtotal;
  const isMinimumEstimate = Boolean(activeService?.mulaiDari) || selimutLembar > 0;

  const estimateWaUrl = (() => {
    if (!activeService) {
      return buildWhatsAppUrl(
        info.waNumber,
        'Halo Mr. Bean Laundry Pare, saya mau tanya daftar harga terbaru.'
      );
    }
    const parts = [
      `Halo Mr. Bean Laundry Pare, saya mau antar cucian dengan perkiraan:`,
      `- ${activeService.nama}: ${weightKg} ${activeService.satuan} (${formatRupiah(mainSubtotal)})`,
    ];
    if (dalamanPcs > 0) {
      parts.push(
        `- Tambahan dalaman: ${dalamanPcs} pcs (${formatRupiah(dalamanSubtotal)})`
      );
    }
    if (selimutLembar > 0) {
      parts.push(
        `- Selimut/sprei: ${selimutLembar} lembar (minimal ${formatRupiah(selimutSubtotal)})`
      );
    }
    parts.push(
      `Total perkiraan: ${isMinimumEstimate ? 'minimal ' : ''}${formatRupiah(
        estimatedTotal
      )}. Apakah bisa diproses?`
    );
    return buildWhatsAppUrl(info.waNumber, parts.join('\n'));
  })();

  return (
    <section
      id="harga"
      className="py-11 sm:py-20 border-t border-[#CCE6F6] bg-[#FFFFFF]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-8">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#0369A1] mb-1">
              01. Daftar harga
            </p>
            <h2 className="font-display text-[1.5rem] sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight text-[#0F172A]">
              Tarif jelas &amp; transparan
            </h2>
          </div>

          <a
            href="#faq"
            className="text-xs sm:text-sm font-semibold text-[#0369A1] hover:underline whitespace-nowrap"
          >
            Info minimal berat &amp; mesin ada di FAQ →
          </a>
        </div>

        {/* Single crisp clothes-only notice — no duplicate payment/capacity boxes */}
        <div className="mb-6 rounded-2xl bg-[#EAF6FE] border border-[#9BD4F5] px-4 py-3 flex items-start gap-2.5">
          <AlertCircle
            className="w-4 h-4 sm:w-5 sm:h-5 text-[#0369A1] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-xs sm:text-sm text-[#0C4A6E] leading-snug">
            <strong className="font-bold text-[#0F172A]">
              Tarif kiloan khusus pakaian
            </strong>{' '}
            (termasuk sarung bantal, kaus kaki &amp; perlengkapan sholat) — dalaman, selimut, dan sprei dihitung terpisah.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Compact Bounding-Box Price Cards */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2.5">
              <h3 className="text-xs font-semibold text-[#475569]">
                Layanan kiloan
              </h3>

              {mainServices.map((service) => {
                const Icon = getServiceIcon(service);
                return (
                  <article
                    key={service.id}
                    className={`rounded-2xl bg-[#F6FBFF] border-2 border-[#CCE6F6] hover:border-[#0369A1]/50 p-3.5 sm:p-4 transition-colors flex items-center justify-between gap-3 ${
                      !service.tersedia ? 'opacity-60' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-10 h-10 rounded-xl bg-[#EAF6FE] border border-[#CCE6F6] text-[#0369A1] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h4 className="font-display text-base sm:text-lg font-bold text-[#0F172A] leading-tight">
                          {service.nama}
                        </h4>
                        <p className="mt-0.5 text-xs text-[#475569] line-clamp-1 sm:line-clamp-none">
                          {service.estimasi || 'Khusus pakaian'}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#FFFFFF] border border-[#CCE6F6] px-3 py-2 sm:px-4 sm:py-2.5 text-right shrink-0 min-w-[112px] sm:min-w-[132px]">
                      {service.harga !== null && service.harga > 0 ? (
                        <>
                          {service.mulaiDari && (
                            <p className="text-[11px] font-semibold text-[#475569] leading-none mb-0.5">
                              Mulai
                            </p>
                          )}
                          <p className="font-display text-lg sm:text-xl font-bold text-[#0369A1] tabular-nums leading-tight">
                            {formatRupiah(service.harga)}
                            <span className="text-xs font-medium text-[#475569]">
                              /{service.satuan}
                            </span>
                          </p>
                        </>
                      ) : (
                        <a
                          href={buildWhatsAppUrl(
                            info.waNumber,
                            `Halo Mr. Bean Laundry Pare, berapa tarif ${service.nama} per ${service.satuan}?`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs sm:text-sm font-bold text-[#0369A1] hover:underline whitespace-nowrap"
                        >
                          Tanya WA
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {addonServices.length > 0 && (
              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold text-[#475569]">
                  Biaya tambahan &amp; per lembar
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-stretch">
                  {addonServices.map((item) => {
                    const isMinimalPrice = item.mulaiDari;
                    const Icon = getServiceIcon(item);
                    return (
                      <article
                        key={item.id}
                        className={`rounded-2xl border-2 p-3.5 sm:p-4 flex items-center justify-between gap-3 sm:flex-col sm:items-stretch sm:justify-between ${
                          isMinimalPrice
                            ? 'bg-[#EAF6FE] border-[#0369A1]/40'
                            : 'bg-[#F6FBFF] border-[#CCE6F6]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-9 h-9 rounded-xl bg-[#FFFFFF] border border-[#CCE6F6] text-[#0369A1] flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <h4 className="font-display text-base font-bold text-[#0F172A] leading-tight">
                              {item.nama}
                            </h4>
                            <p className="mt-0.5 text-[11px] sm:text-xs text-[#475569] leading-snug">
                              {isMinimalPrice
                                ? 'Sesuai ukuran & tebal'
                                : 'Kelipatan per 3 pcs'}
                            </p>
                          </div>
                        </div>

                        <div className="text-right sm:text-left sm:pt-3 sm:border-t sm:border-[#B2DAF2] shrink-0">
                          {item.harga !== null && item.harga > 0 ? (
                            <>
                              {isMinimalPrice && (
                                <p className="text-[11px] font-bold tracking-wide text-[#075985] leading-none mb-0.5">
                                  MINIMAL
                                </p>
                              )}
                              <p className="font-display text-lg sm:text-xl font-bold text-[#0369A1] tabular-nums leading-tight">
                                {formatRupiah(item.harga)}
                                <span className="text-xs font-medium text-[#475569]">
                                  {' '}
                                  /{item.satuan}
                                </span>
                              </p>
                            </>
                          ) : (
                            <span className="text-sm font-bold text-[#0F172A]">
                              Tanya WA
                            </span>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right: Sleek Compact Estimator */}
          <aside className="lg:col-span-5 rounded-3xl bg-[#EAF6FE] border-2 border-[#B2DAF2] p-4 sm:p-6">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#FFFFFF] border border-[#CCE6F6] flex items-center justify-center text-[#0369A1] shrink-0">
                <Calculator className="w-4 h-4" aria-hidden="true" />
              </span>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A]">
                Hitung perkiraan biaya
              </h3>
            </div>

            {pricedMainServices.length > 0 ? (
              <div className="mt-4 space-y-4">
                <div className="grid grid-cols-1 gap-2">
                  {pricedMainServices.map((svc) => {
                    const isActive = svc.id === activeService?.id;
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => setSelectedServiceId(svc.id)}
                        className={`w-full min-h-[42px] flex items-center justify-between px-3.5 py-2 rounded-xl text-left text-xs sm:text-sm font-semibold transition-all ${
                          isActive
                            ? 'bg-[#0369A1] text-white'
                            : 'bg-[#FFFFFF] text-[#0F172A] border border-[#CCE6F6] hover:border-[#0369A1]/50'
                        }`}
                      >
                        <span className="truncate pr-2">{svc.nama}</span>
                        <span className="tabular-nums shrink-0 opacity-95">
                          {formatRupiah(svc.harga ?? 0)}/{svc.satuan}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Weight stepper + slider */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="weight-range"
                      className="text-xs font-semibold text-[#475569]"
                    >
                      Berat pakaian
                    </label>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setWeightKg((w) => Math.max(1, w - 1))}
                        className="w-8 h-8 rounded-full bg-[#FFFFFF] border border-[#B2DAF2] flex items-center justify-center text-[#0F172A] hover:border-[#0369A1] hover:text-[#0369A1] transition-colors"
                        aria-label="Kurangi berat"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-12 text-center font-display text-base font-bold text-[#0F172A] tabular-nums">
                        {weightKg} kg
                      </span>
                      <button
                        type="button"
                        onClick={() => setWeightKg((w) => Math.min(25, w + 1))}
                        className="w-8 h-8 rounded-full bg-[#FFFFFF] border border-[#B2DAF2] flex items-center justify-center text-[#0F172A] hover:border-[#0369A1] hover:text-[#0369A1] transition-colors"
                        aria-label="Tambah berat"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <input
                    id="weight-range"
                    type="range"
                    min={1}
                    max={25}
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="w-full accent-[#0369A1] cursor-pointer"
                  />
                </div>

                {/* Optional Add-ons Stepper */}
                <div className="pt-3 border-t border-[#B2DAF2] space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-[#0F172A]">
                        Dalaman
                      </p>
                      <p className="text-[11px] text-[#475569] tabular-nums">
                        +{formatRupiah(dalamanRate)} / 3 pcs
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setDalamanPcs((n) => Math.max(0, n - 1))}
                        className="w-8 h-8 rounded-full bg-[#FFFFFF] border border-[#B2DAF2] flex items-center justify-center text-[#0F172A] hover:border-[#0369A1] hover:text-[#0369A1] transition-colors"
                        aria-label="Kurangi jumlah dalaman"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-12 text-center text-xs sm:text-sm font-bold text-[#0F172A] tabular-nums">
                        {dalamanPcs} pcs
                      </span>
                      <button
                        type="button"
                        onClick={() => setDalamanPcs((n) => Math.min(30, n + 1))}
                        className="w-8 h-8 rounded-full bg-[#FFFFFF] border border-[#B2DAF2] flex items-center justify-center text-[#0F172A] hover:border-[#0369A1] hover:text-[#0369A1] transition-colors"
                        aria-label="Tambah jumlah dalaman"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-[#0F172A]">
                        Selimut / Sprei
                      </p>
                      <p className="text-[11px] text-[#475569] tabular-nums">
                        <strong className="text-[#075985]">min.</strong>{' '}
                        {formatRupiah(selimutRate)} / lbr
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setSelimutLembar((n) => Math.max(0, n - 1))
                        }
                        className="w-8 h-8 rounded-full bg-[#FFFFFF] border border-[#B2DAF2] flex items-center justify-center text-[#0F172A] hover:border-[#0369A1] hover:text-[#0369A1] transition-colors"
                        aria-label="Kurangi jumlah selimut atau sprei"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-12 text-center text-xs sm:text-sm font-bold text-[#0F172A] tabular-nums">
                        {selimutLembar} lbr
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setSelimutLembar((n) => Math.min(10, n + 1))
                        }
                        className="w-8 h-8 rounded-full bg-[#FFFFFF] border border-[#B2DAF2] flex items-center justify-center text-[#0F172A] hover:border-[#0369A1] hover:text-[#0369A1] transition-colors"
                        aria-label="Tambah jumlah selimut atau sprei"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Result */}
                <div className="pt-3 border-t border-[#B2DAF2]">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs sm:text-sm font-semibold text-[#0F172A]">
                      {isMinimumEstimate ? 'Perkiraan minimal' : 'Estimasi biaya'}
                    </span>
                    <span className="font-display text-2xl sm:text-3xl font-bold text-[#0369A1] tabular-nums">
                      {formatRupiah(estimatedTotal)}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#475569]">
                    Total pasti saat penimbangan · bayar saat ambil (Tunai/QRIS).
                  </p>
                </div>

                <a
                  href={estimateWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#0369A1] text-white text-sm font-semibold hover:bg-[#075985] active:scale-[0.98] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
                >
                  <WhatsAppIcon className="w-[18px] h-[18px]" />
                  <span>Konfirmasi via WhatsApp</span>
                </a>
              </div>
            ) : (
              <p className="mt-3 text-sm text-[#334155]">
                Hubungi WhatsApp untuk info tarif terbaru.
              </p>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
