import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { getIndiaDate, type ActiveFestival } from '../utils/festivalThemeEngine';

function FestivalMark({ themeId }: { themeId: ActiveFestival['festival']['themeId'] }) {
  if (themeId === 'diwali') return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M9 29h30c-2 8-7 12-15 12S11 37 9 29Z" /><path d="M14 25c3 2 17 2 20 0M24 5c-5 7 5 8 0 15-5-7 5-8 0-15Z" /></svg>;
  if (themeId === 'holi') return <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="15" cy="17" r="7" /><circle cx="31" cy="14" r="5" /><circle cx="27" cy="31" r="9" /><circle cx="11" cy="34" r="3" /></svg>;
  if (themeId === 'independence') return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 14h32M8 24h32M8 34h32" /><circle cx="15" cy="14" r="2" /><circle cx="32" cy="24" r="2" /><circle cx="20" cy="34" r="2" /></svg>;
  if (themeId === 'republic') return <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="15" /><circle cx="24" cy="24" r="5" />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M24 9v10" transform={`rotate(${i * 30} 24 24)`} />)}</svg>;
  if (themeId === 'ramadan' || themeId === 'eid-fitr' || themeId === 'eid-adha') return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M30 6a17 17 0 1 0 12 27A16 16 0 0 1 30 6Z" /><path d="m34 7 1.5 3 3.5.5-2.5 2.3.6 3.4-3.1-1.6-3 1.6.6-3.4-2.5-2.3 3.5-.5Z" /><path d="M12 32h8v10h-8zM10 32l6-7 6 7M11 42h10" /></svg>;
  if (themeId === 'pongal') return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M13 23h22l-3 17H16l-3-17ZM11 23h26M17 18c4-4 10-4 14 0M24 17V7M24 13c-5 0-7-3-7-6 5 0 7 2 7 6ZM24 11c0-5 3-7 7-7 0 5-2 7-7 7Z" /></svg>;
  if (themeId === 'new-year') return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="m24 4 3.8 12.2L40 12l-4.2 12L48 28l-12.2 3.8L40 44l-12.2-4.2L24 52l-3.8-12.2L8 44l4.2-12L0 28l12.2-3.8L8 12l12.2 4.2Z" transform="translate(0 -4) scale(.96)" /><circle cx="37" cy="10" r="2" /><circle cx="10" cy="37" r="1.5" /></svg>;
  return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="m24 5 3.5 11.5L39 12l-4.5 11.5L46 27l-11.5 3.5L39 42l-11.5-4.5L24 49l-3.5-11.5L9 42l4.5-11.5L2 27l11.5-3.5L9 12l11.5 4.5Z" transform="translate(0 -3) scale(.94)" /></svg>;
}

export function FestivalGreeting({ active }: { active: ActiveFestival }) {
  const bannerRef = useRef<HTMLElement>(null);
  const storageKey = `zenith-festival-dismissed:${active.festival.id}`;
  const [dismissed, setDismissed] = useState(() => {
    try { return sessionStorage.getItem(storageKey) === '1'; } catch { return false; }
  });
  useEffect(() => {
    const banner = bannerRef.current;
    if (!banner) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      banner.classList.add('is-visible');
      return;
    }
    const observer = new IntersectionObserver(([entry]) => banner.classList.toggle('is-visible', entry.isIntersecting), { threshold: 0.05 });
    observer.observe(banner);
    return () => observer.disconnect();
  }, []);
  if (dismissed) return null;

  const dismiss = () => {
    try { sessionStorage.setItem(storageKey, '1'); } catch { /* The greeting still dismisses for this page session. */ }
    setDismissed(true);
  };

  const isUpcoming = getIndiaDate() < active.festival.date;
  const isNewYear = active.festival.themeId === 'new-year';
  const celebrationTitle = active.festival.themeId === 'eid-adha' ? 'Eid al-Adha / Bakrid' : active.festival.name;
  const year = active.festival.date.slice(0, 4);
  const headline = isNewYear ? 'New Year. New Horizons. Stronger Connections.' : isUpcoming ? `${celebrationTitle} is coming` : active.festival.greeting;
  const festivalDetail = isUpcoming
    ? `${celebrationTitle} festive theme - Zenith Logistics`
    : `${celebrationTitle} celebration - Zenith Logistics`;
  const detail = isNewYear
    ? `${year} - Here's to moving businesses forward and connecting destinations across the globe.`
    : festivalDetail;

  return <aside ref={bannerRef} className={`festival-greeting festival-greeting-${active.theme.animation}`} role="status" aria-live="polite">
    <span className="festival-greeting-mark"><FestivalMark themeId={active.festival.themeId} /></span>
    <span className="festival-greeting-copy"><strong>{headline}</strong><small>{detail}</small></span>
    <button type="button" onClick={dismiss} aria-label="Dismiss festival greeting"><X size={17} /></button>
  </aside>;
}
