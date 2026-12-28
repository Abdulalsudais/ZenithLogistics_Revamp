import { useEffect, useState } from 'react';
import {
  ApproachSection, CtaSection, FaqSection, Hero, IndustriesSection, MetricsSection,
  NetworkSection, ProcessSection, QuoteSection, ServicesSection, TrustStrip,
  WhatsAppFloat, ZenithFooter, ZenithNavbar,
} from './components/ZenithSections';
import { useScrollReveal } from './hooks/useScrollReveal';
import { GlobalStats } from './components/GlobalStats';
import { FestivalGreeting } from './components/FestivalGreeting';
import { FestivalMotionLayer } from './components/FestivalMotionLayer';
import { useFestivalTheme } from './hooks/useFestivalTheme';
import type { ColorMode, FestivalThemePreview } from './hooks/useFestivalTheme';

export default function App() {
  useScrollReveal();
  const [themePreview, setThemePreview] = useState<FestivalThemePreview>('automatic');
  const [colorMode, setColorMode] = useState<ColorMode>(() => {
    try { return localStorage.getItem('zenith-color-mode') === 'dark' ? 'dark' : 'light'; } catch { return 'light'; }
  });
  const activeFestival = useFestivalTheme(themePreview);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    document.documentElement.dataset.colorMode = colorMode;
    try { localStorage.setItem('zenith-color-mode', colorMode); } catch { /* Theme remains active for this page session. */ }
  }, [colorMode]);

  useEffect(() => {
    if (!mobileNavOpen) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileNavOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [mobileNavOpen]);

  const goToQuote = (service = '') => {
    if (service) setSelectedService(service);
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
    setMobileNavOpen(false);
  };

  return <div className="site-shell">
    <ZenithNavbar mobileNavOpen={mobileNavOpen} setMobileNavOpen={setMobileNavOpen} onQuote={() => goToQuote()} themePreview={themePreview} setThemePreview={setThemePreview} colorMode={colorMode} onToggleColorMode={() => setColorMode((mode) => mode === 'dark' ? 'light' : 'dark')} />
    {activeFestival && <FestivalGreeting key={activeFestival.festival.id} active={activeFestival} />}
    <FestivalMotionLayer themeId={activeFestival?.festival.themeId ?? null} />
    <main>
      <Hero onQuote={() => goToQuote()} festivalTheme={activeFestival?.festival.themeId ?? null} festivalYear={activeFestival?.festival.date.slice(0, 4)} />
      <GlobalStats />
      <TrustStrip />
      <ServicesSection onQuote={goToQuote} />
      <ApproachSection />
      <IndustriesSection />
      <NetworkSection />
      <MetricsSection />
      <ProcessSection />
      <QuoteSection selectedService={selectedService} />
      <FaqSection openFaq={openFaq} setOpenFaq={setOpenFaq} />
      <CtaSection onQuote={() => goToQuote()} />
    </main>
    <ZenithFooter />
    <WhatsAppFloat />
  </div>;
}
