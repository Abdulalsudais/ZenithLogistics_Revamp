import { useEffect, useState } from 'react';
import { createNewYearOccurrence, festivalCalendar, festivalThemes, type FestivalThemeId } from '../config/festivalCalendar';
import { evaluateFestival, getIndiaDate, millisecondsUntilIndiaMidnight, type ActiveFestival } from '../utils/festivalThemeEngine';

export type FestivalThemePreview = 'automatic' | 'default' | FestivalThemeId;
export type ColorMode = 'light' | 'dark';

export function useFestivalTheme(preview: FestivalThemePreview = 'automatic'): ActiveFestival | null {
  const [calendarFestival, setCalendarFestival] = useState<ActiveFestival | null>(() => evaluateFestival());

  useEffect(() => {
    let timer = 0;
    const refreshAtMidnight = () => {
      const next = evaluateFestival();
      setCalendarFestival((current) => current?.festival.id === next?.festival.id ? current : next);
      timer = window.setTimeout(refreshAtMidnight, millisecondsUntilIndiaMidnight());
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        window.clearTimeout(timer);
        refreshAtMidnight();
      }
    };
    refreshAtMidnight();
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  const active = preview === 'automatic' ? calendarFestival : preview === 'default' ? null : (() => {
    const previewDate = getIndiaDate();
    const year = Number(previewDate.slice(0, 4));
    const newYear = preview === 'new-year'
      ? createNewYearOccurrence(previewDate <= `${year}-01-03` ? year : year + 1)
      : null;
    const template = newYear ?? festivalCalendar.find((festival) => festival.themeId === preview);
    if (template) {
      const festival = { ...template, id: `preview-${preview}`, name: preview === 'eid-fitr' ? 'Eid al-Fitr' : preview === 'eid-adha' ? 'Eid al-Adha / Bakrid' : template.name };
      return { festival, theme: festivalThemes[preview], activationStart: '', activationEnd: '' };
    }
    return null;
  })();

  useEffect(() => {
    const root = document.documentElement;
    if (!active) {
      delete root.dataset.festivalTheme;
      ['primary', 'secondary', 'accent', 'background', 'glow', 'text'].forEach((key) => root.style.removeProperty(`--festival-${key}`));
      return;
    }
    root.dataset.festivalTheme = active.festival.themeId;
    root.style.setProperty('--festival-primary', active.theme.primary);
    root.style.setProperty('--festival-secondary', active.theme.secondary);
    root.style.setProperty('--festival-accent', active.theme.accent);
    root.style.setProperty('--festival-background', active.theme.background);
    root.style.setProperty('--festival-glow', active.theme.glow);
    root.style.setProperty('--festival-text', active.theme.text);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>('.hero, .global-stats-section'));
    if (!('IntersectionObserver' in window)) {
      sections.forEach((section) => section.classList.add('festival-motion-visible'));
      return () => sections.forEach((section) => section.classList.remove('festival-motion-visible'));
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle('festival-motion-visible', entry.isIntersecting));
    }, { threshold: 0.05 });
    sections.forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      sections.forEach((section) => section.classList.remove('festival-motion-visible'));
    };
  }, [active?.festival.id]);

  return active;
}
