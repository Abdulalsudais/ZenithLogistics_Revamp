import { createNewYearOccurrence, festivalCalendar, festivalThemes, type FestivalOccurrence, type FestivalThemeId } from '../config/festivalCalendar';

export interface ActiveFestival {
  festival: FestivalOccurrence;
  theme: (typeof festivalThemes)[FestivalThemeId];
  activationStart: string;
  activationEnd: string;
}

export function getIndiaDate(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now);
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? '';
  return `${part('year')}-${part('month')}-${part('day')}`;
}

export function addCalendarDays(date: string, days: number): string {
  const [year, month, day] = date.split('-').map(Number);
  const value = new Date(Date.UTC(year, month - 1, day + days));
  return `${value.getUTCFullYear()}-${String(value.getUTCMonth() + 1).padStart(2, '0')}-${String(value.getUTCDate()).padStart(2, '0')}`;
}

export function evaluateFestival(date = getIndiaDate(), calendar = festivalCalendar): ActiveFestival | null {
  const currentYear = Number(date.slice(0, 4));
  const yearlyCalendar = [...calendar, createNewYearOccurrence(currentYear), createNewYearOccurrence(currentYear + 1)];
  const active = yearlyCalendar.flatMap((festival) => {
    const activationStart = addCalendarDays(festival.date, -4);
    const activationEnd = addCalendarDays(festival.endDate ?? festival.date, 2);
    return date >= activationStart && date <= activationEnd
      ? [{ festival, activationStart, activationEnd }]
      : [];
  });
  active.sort((a, b) => b.festival.priority - a.festival.priority || a.festival.id.localeCompare(b.festival.id));
  const chosen = active[0];
  return chosen ? { ...chosen, theme: festivalThemes[chosen.festival.themeId] } : null;
}

export function millisecondsUntilIndiaMidnight(now = new Date()): number {
  const nextDate = addCalendarDays(getIndiaDate(now), 1);
  const nextMidnight = new Date(`${nextDate}T00:00:00+05:30`).getTime();
  return Math.max(1000, nextMidnight - now.getTime() + 100);
}
