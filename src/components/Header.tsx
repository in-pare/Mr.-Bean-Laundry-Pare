import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/defaultData';
import { LogoSlot } from './MediaSlot';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeaderProps {
  waNumber: string;
  logoUrl: string;
  businessName: string;
}

const NAV_ITEMS = [
  { label: 'Harga', href: '#harga' },
  { label: 'Alur', href: '#info' },
  { label: 'Profil', href: '#profil' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Lokasi', href: '#lokasi' },
];

export function Header({ waNumber, logoUrl, businessName }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const waUrl = buildWhatsAppUrl(
    waNumber,
    'Halo Mr. Bean Laundry Pare, saya mau tanya info layanan laundry.'
  );

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F6FBFF]/95 backdrop-blur-md border-b border-[#CCE6F6]">
      <div className="max-w-6xl mx-auto px-3.5 sm:px-8 h-16 flex items-center justify-between gap-2 sm:gap-8">
        {/* Zone 1: Real logo + compact brand wordmark */}
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 font-display text-[17px] sm:text-xl font-bold tracking-tight text-[#0F172A] hover:text-[#0369A1] transition-colors whitespace-nowrap min-w-0 shrink"
        >
          <LogoSlot
            src={logoUrl}
            alt={`Logo ${businessName}`}
            className="h-9 sm:h-11 w-auto"
          />
          <span className="truncate">
            Mr. Bean Laundry{' '}
            <span className="hidden sm:inline text-[#0369A1]">Pare</span>
          </span>
        </a>

        {/* Zone 2: Clean single-line nav links (desktop) */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#334155] shrink-0"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-[#0369A1] transition-colors whitespace-nowrap shrink-0 after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#0369A1] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 h-9 sm:h-10 rounded-full bg-[#0369A1] text-white text-xs sm:text-sm font-semibold hover:bg-[#075985] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span className="hidden sm:inline">Chat WA</span>
            <span className="sm:hidden">WA</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-[#0F172A] hover:bg-[#EAF6FE] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#0369A1]"
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="md:hidden border-t border-[#CCE6F6] bg-[#F6FBFF] px-4 py-3 flex flex-col gap-1 anim-rise-in"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 px-2 text-base font-medium text-[#0F172A] hover:text-[#0369A1] border-b border-[#CCE6F6]/70 last:border-b-0 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
