import {
  BookOpen,
  Briefcase,
  Building2,
  GraduationCap,
  Home,
  Scale,
  Shirt,
  Sparkles,
  Users,
  Wind,
} from 'lucide-react';
import type { LaundryInfo } from '../types/laundry';
import { LogoSlot } from './MediaSlot';

interface AboutSectionProps {
  info: LaundryInfo;
}

const STRENGTHS = [
  { label: 'Bersih tuntas', icon: Sparkles },
  { label: 'Wangi awet', icon: Wind },
  { label: 'Lipatan rapi', icon: Shirt },
  { label: 'Jujur timbangan', icon: Scale },
];

const CLIENT_SEGMENTS = [
  {
    title: 'Anak kos & pelajar',
    hint: 'Kampung Inggris Barat',
    icon: GraduationCap,
  },
  {
    title: 'Guru & pengajar',
    hint: 'Tutor & pendidik Pare',
    icon: BookOpen,
  },
  {
    title: 'Pekerja mess',
    hint: 'Karyawan & pekerja harian',
    icon: Briefcase,
  },
  {
    title: 'Keluarga sibuk',
    hint: 'Cucian rutin rumah tangga',
    icon: Users,
  },
  {
    title: 'Lembaga kursus',
    hint: 'Asrama & kerja sama rutin',
    icon: Building2,
  },
  {
    title: 'Warga sekitar',
    hint: 'Singgahan, Pelem, Tegalsari, Tegalarum, Tegowangi & Centong',
    icon: Home,
  },
];

export function AboutSection({ info }: AboutSectionProps) {
  const startYear = Number.parseInt(info.tahunBerdiri, 10);
  const yearsServing =
    Number.isFinite(startYear) && startYear > 1990
      ? Math.max(1, new Date().getFullYear() - startYear)
      : 12;

  return (
    <section
      id="profil"
      className="py-11 sm:py-20 bg-[#FFFFFF] border-t border-[#CCE6F6]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Compact Crest + Short Experience Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="flex flex-col drop-shadow-[0_10px_24px_rgba(3,105,161,0.12)]">
              {/* Top light stub with crisp border & diagonal stripe only on light stub */}
              <div className="rounded-t-3xl rounded-b-[18px] bg-[#F6FBFF] border-2 border-[#9BD4F5] overflow-hidden">
                <div className="h-3 w-full ticket-stripe border-b border-[#CCE6F6]" />

                <div className="p-5 sm:p-7 flex sm:flex-col items-center justify-between sm:justify-center gap-4 text-left sm:text-center">
                  <div className="bg-[#FFFFFF] border border-[#CCE6F6] rounded-2xl px-3.5 py-2.5 sm:px-5 sm:py-4 shrink-0">
                    <LogoSlot
                      src={info.logoUrl}
                      alt={`Logo ${info.namaUsaha}`}
                      className="h-14 sm:h-24 w-auto"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-medium tracking-widest uppercase text-[#0369A1]">
                      {info.tahunBerdiri === '2014'
                        ? 'Est. 22 Juli 2014 · Pare, Kediri'
                        : `Est. ${info.tahunBerdiri} · Pare, Kediri`}
                    </p>
                    <p className="mt-1 font-display text-3xl sm:text-5xl font-bold text-[#0F172A] tabular-nums leading-none">
                      {yearsServing}+ tahun
                    </p>
                    <p className="text-xs sm:text-sm text-[#475569] mt-1.5">
                      Usaha rumahan keluarga
                    </p>
                  </div>
                </div>
              </div>

              {/* Clean perforated tear seam between both rounded stubs */}
              <div
                aria-hidden="true"
                className="mx-5 border-t-2 border-dashed border-[#9BD4F5]"
              />

              {/* Bottom blue stub with continuous rounded corners forming a true curved notch */}
              <div className="rounded-t-[18px] rounded-b-3xl bg-[#0369A1] border-2 border-[#0369A1] text-white px-5 py-3.5 flex items-center justify-between gap-2 text-[11px] sm:text-xs font-mono tracking-wider uppercase">
                <span className="whitespace-nowrap">Mr. Bean Laundry Pare</span>
                <span className="opacity-90 whitespace-nowrap truncate">Kampung Inggris</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-semibold text-[#0369A1] mb-1">
              03. Profil &amp; pelanggan
            </p>
            <h2 className="font-display text-[1.5rem] sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight text-[#0F172A]">
              Dipercaya lintas kalangan sejak {info.tahunBerdiri}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
              Setiap cucian dirawat telaten seperti pakaian sendiri dengan
              standar kualitas yang konsisten dari tahun ke tahun.
            </p>

            {/* 4 crisp visual quality chips */}
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3">
              {STRENGTHS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-xl bg-[#F6FBFF] border border-[#CCE6F6] px-3 py-2.5 flex items-center gap-2.5"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#EAF6FE] text-[#0369A1] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#0F172A]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Highlighted Client Segments Grid (2 cols on mobile, 3 cols on desktop) */}
        <div className="mt-8 sm:mt-12 pt-7 sm:pt-9 border-t border-[#CCE6F6]">
          <div className="mb-5">
            <h3 className="font-display text-lg sm:text-2xl font-bold text-[#0F172A]">
              Siapa saja yang biasa cuci di sini?
            </h3>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4 items-stretch">
            {CLIENT_SEGMENTS.map((client) => {
              const Icon = client.icon;
              return (
                <article
                  key={client.title}
                  className="rounded-2xl bg-[#F6FBFF] border-2 border-[#CCE6F6] p-3.5 sm:p-5 flex flex-col gap-2.5"
                >
                  <span className="w-9 h-9 rounded-xl bg-[#FFFFFF] border border-[#CCE6F6] text-[#0369A1] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-display text-sm sm:text-base font-bold text-[#0F172A] leading-snug">
                      {client.title}
                    </h4>
                    <p className="mt-0.5 text-[11px] sm:text-xs text-[#475569] leading-snug">
                      {client.hint}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
