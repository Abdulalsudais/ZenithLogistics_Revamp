import { islamicFestivalCalendar, type DateStatus } from './islamicFestivalCalendar';

export type FestivalThemeId = 'diwali' | 'holi' | 'independence' | 'republic' | 'ramadan' | 'eid-fitr' | 'eid-adha' | 'pongal' | 'christmas' | 'new-year';

export interface FestivalOccurrence {
  id: string;
  name: string;
  date: string;
  endDate?: string;
  themeId: FestivalThemeId;
  greeting: string;
  priority: number;
  status: DateStatus;
  source?: string;
  note?: string;
}

export interface FestivalTheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  glow: string;
  text: string;
  animation: 'lights' | 'powder' | 'ribbon' | 'chakra' | 'lanterns' | 'harvest' | 'snow' | 'new-year';
}

export const festivalThemes: Record<FestivalThemeId, FestivalTheme> = {
  diwali: { primary: '#9a5b00', secondary: '#f59e0b', accent: '#ffe7a3', background: '#fff8e8', glow: 'rgba(245,158,11,.22)', text: '#17394d', animation: 'lights' },
  holi: { primary: '#7e22ce', secondary: '#ec4899', accent: '#fde047', background: '#fff6fb', glow: 'rgba(236,72,153,.2)', text: '#17394d', animation: 'powder' },
  independence: { primary: '#b45309', secondary: '#15803d', accent: '#fff7ed', background: '#f6fbf8', glow: 'rgba(249,115,22,.16)', text: '#17394d', animation: 'ribbon' },
  republic: { primary: '#b45309', secondary: '#15803d', accent: '#dbeafe', background: '#f6fbf8', glow: 'rgba(59,130,246,.16)', text: '#17394d', animation: 'chakra' },
  ramadan: { primary: '#047857', secondary: '#d4a72c', accent: '#f5e7a1', background: '#f2f8f5', glow: 'rgba(5,150,105,.18)', text: '#102d31', animation: 'lanterns' },
  'eid-fitr': { primary: '#047857', secondary: '#c99a27', accent: '#fff7da', background: '#fffdf5', glow: 'rgba(16,185,129,.17)', text: '#17394d', animation: 'lanterns' },
  'eid-adha': { primary: '#047857', secondary: '#d4a72c', accent: '#f8faf5', background: '#f5f9f4', glow: 'rgba(5,150,105,.15)', text: '#17394d', animation: 'lanterns' },
  pongal: { primary: '#a54b12', secondary: '#15803d', accent: '#facc15', background: '#fff9eb', glow: 'rgba(234,146,26,.18)', text: '#17394d', animation: 'harvest' },
  christmas: { primary: '#b42332', secondary: '#16734b', accent: '#f3d77a', background: '#fff8f7', glow: 'rgba(190,35,54,.16)', text: '#17394d', animation: 'snow' },
  'new-year': { primary: '#102746', secondary: '#D8B56D', accent: '#F2DCA6', background: '#071426', glow: 'rgba(216,181,109,.18)', text: '#f8fafc', animation: 'new-year' },
};

const diwaliDates = ['2027-10-29','2028-10-17','2029-11-05','2030-10-26','2031-11-14','2032-11-02','2033-10-22','2034-11-10','2035-10-30','2036-10-18'];
const holiDates = ['2027-03-22','2028-03-11','2029-03-01','2030-03-20','2031-03-09','2032-03-27','2033-03-16','2034-03-05','2035-03-24','2036-03-12'];

const dateRows: { date: string; themeId: FestivalThemeId; name: string; greeting: string; priority: number; status?: DateStatus; source?: string; note?: string }[] = [
  ...diwaliDates.map((date) => ({ date, themeId: 'diwali' as const, name: 'Diwali', greeting: 'Happy Diwali!', priority: 70, source: 'https://www.panchangguru.com/diwali-calendar', note: 'New Delhi Lakshmi Puja date projection; regional panchang dates can differ by a day.' })),
  ...holiDates.map((date) => ({ date, themeId: 'holi' as const, name: 'Holi', greeting: 'Happy Holi!', priority: 70, source: 'https://trenderhq.com/holi-dates-for-the-next-100-years-2027-to-2126/', note: 'New Delhi Holi date projection; local observance can differ by a day.' })),
  ...Array.from({ length: 10 }, (_, index) => ({ date: `${2027 + index}-01-26`, themeId: 'republic' as const, name: 'Republic Day', greeting: 'Happy Republic Day!', priority: 100, status: 'confirmed' as const, source: 'https://knowindia.india.gov.in/national-identity-elements/national-days.php' })),
  ...Array.from({ length: 10 }, (_, index) => ({ date: `${2027 + index}-08-15`, themeId: 'independence' as const, name: 'Independence Day', greeting: 'Happy Independence Day!', priority: 95, status: 'confirmed' as const, source: 'https://knowindia.india.gov.in/national-identity-elements/national-days.php' })),
  ...Array.from({ length: 10 }, (_, index) => ({ date: `${2027 + index}-${index === 0 ? '01-15' : '01-14'}`, themeId: 'pongal' as const, name: 'Pongal', greeting: 'Happy Pongal!', priority: 70, source: index === 0 ? 'https://www.timeanddate.com/holidays/india/pongal' : 'https://www.drikpanchang.com/calendars/indian/indiancalendar.html', note: 'Pongal date is maintained as a local estimate and should be checked against the Tamil Nadu calendar.' })),
  { date: '2026-12-25', themeId: 'christmas', name: 'Christmas', greeting: 'Merry Christmas!', priority: 70, status: 'confirmed', source: 'https://www.timeanddate.com/holidays/india/christmas-day' },
  ...Array.from({ length: 10 }, (_, index) => ({ date: `${2027 + index}-12-25`, themeId: 'christmas' as const, name: 'Christmas', greeting: 'Merry Christmas!', priority: 70, status: 'confirmed' as const, source: 'https://www.timeanddate.com/holidays/india/christmas-day' })),
];

export const festivalCalendar: FestivalOccurrence[] = [
  ...dateRows.map((item) => ({ ...item, id: `${item.themeId}-${item.date}`, status: item.status ?? 'estimated' as const })),
  ...islamicFestivalCalendar.flatMap((year) => [
    ...year.ramadan.map((period, index) => ({ id: `ramadan-${period.startDate}`, name: 'Ramadan', date: period.startDate, endDate: period.endDate, themeId: 'ramadan' as const, greeting: 'Ramadan Kareem.', priority: 60, status: period.status, source: period.source, note: period.note })),
    ...year.eidAlFitr.map((event) => ({ id: `eid-fitr-${event.date}`, name: 'Eid al-Fitr', date: event.date, themeId: 'eid-fitr' as const, greeting: 'Eid Mubarak!', priority: 110, status: event.status, source: event.source, note: event.note })),
    ...year.eidAlAdha.map((event) => ({ id: `eid-adha-${event.date}`, name: 'Eid al-Adha / Bakrid', date: event.date, themeId: 'eid-adha' as const, greeting: 'Eid Mubarak!', priority: 105, status: event.status, source: event.source, note: event.note })),
  ]),
];

export function createNewYearOccurrence(year: number): FestivalOccurrence {
  return {
    id: `new-year-${year}`,
    name: `New Year Celebration ${year}`,
    date: `${year}-01-01`,
    themeId: 'new-year',
    greeting: `Happy New Year ${year}!`,
    priority: 55,
    status: 'confirmed',
  };
}
