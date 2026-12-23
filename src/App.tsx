import { useEffect, useState } from 'react';
import { DEFAULT_LAUNDRY_DATA } from './data/defaultData';
import type { LaundryPayload } from './types/laundry';
import {
  fetchFromAppsScript,
  getAppsScriptUrl,
} from './services/sheetsService';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PriceSection } from './components/PriceSection';
import { InfoRulesSection } from './components/InfoRulesSection';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { LocationSection } from './components/LocationSection';

export default function App() {
  const [data, setData] = useState<LaundryPayload>(DEFAULT_LAUNDRY_DATA);

  // Dynamic canonical URL and og:url for SEO
  useEffect(() => {
    const pageUrl = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = pageUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>(
      'meta[property="og:url"]'
    );
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = pageUrl;
  }, []);

  // Silent background sync from Google Apps Script if VITE_APPS_SCRIPT_URL is configured
  useEffect(() => {
    const scriptUrl = getAppsScriptUrl();
    if (!scriptUrl) return;

    let cancelled = false;
    fetchFromAppsScript(scriptUrl)
      .then((payload) => {
        if (!cancelled) setData(payload);
      })
      .catch(() => {
        // Silently keep verified default data on network error
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#F6FBFF] text-[#0F172A]">
      <Header
        waNumber={data.info.waNumber}
        logoUrl={data.info.logoUrl}
        businessName={data.info.namaUsaha}
      />

      <main>
        <HeroSection info={data.info} />

        <PriceSection services={data.services} info={data.info} />

        <InfoRulesSection info={data.info} />

        <AboutSection info={data.info} />

        <FaqSection />

        <LocationSection info={data.info} />
      </main>
    </div>
  );
}
