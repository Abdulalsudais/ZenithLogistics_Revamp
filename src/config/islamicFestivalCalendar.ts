export type DateStatus = 'estimated' | 'confirmed';

export interface RamadanPeriod {
  startDate: string;
  endDate: string;
  status: DateStatus;
  source: string;
  note: string;
}

export interface IslamicFestivalYear {
  year: number;
  ramadan: RamadanPeriod[];
  eidAlFitr: { date: string; status: DateStatus; source: string; note: string }[];
  eidAlAdha: { date: string; status: DateStatus; source: string; note: string }[];
}

// India calendar projection. All lunar dates remain estimates until local
// moon-sighting authorities announce observance dates.
const indiaCalendar = 'https://www.islamiccal.com/en/gregorian-calendar/india/';
const estimate = (year: number, note = 'Indian civil Hijri calendar projection; local moon sighting may shift observance by a day.') => ({
  status: 'estimated' as const,
  source: `${indiaCalendar}${year}/`,
  note,
});

export const islamicFestivalCalendar: IslamicFestivalYear[] = [
  { year: 2027, ramadan: [{ startDate: '2027-02-08', endDate: '2027-03-08', ...estimate(2027) }], eidAlFitr: [{ date: '2027-03-09', ...estimate(2027) }], eidAlAdha: [{ date: '2027-05-16', ...estimate(2027) }] },
  { year: 2028, ramadan: [{ startDate: '2028-01-28', endDate: '2028-02-25', ...estimate(2028) }], eidAlFitr: [{ date: '2028-02-26', ...estimate(2028) }], eidAlAdha: [{ date: '2028-05-05', ...estimate(2028) }] },
  { year: 2029, ramadan: [{ startDate: '2029-01-16', endDate: '2029-02-13', ...estimate(2029) }], eidAlFitr: [{ date: '2029-02-14', ...estimate(2029) }], eidAlAdha: [{ date: '2029-04-24', ...estimate(2029) }] },
  { year: 2030, ramadan: [
    { startDate: '2030-01-05', endDate: '2030-02-03', ...estimate(2030) },
    { startDate: '2030-12-26', endDate: '2031-01-23', ...estimate(2030, 'Second Ramadan period beginning in Gregorian 2030; date is an Indian civil calendar projection and subject to moon sighting.') },
  ], eidAlFitr: [{ date: '2030-02-04', ...estimate(2030) }], eidAlAdha: [{ date: '2030-04-13', ...estimate(2030) }] },
  { year: 2031, ramadan: [{ startDate: '2031-12-15', endDate: '2032-01-13', ...estimate(2031) }], eidAlFitr: [{ date: '2031-01-24', ...estimate(2031, 'Eid for the Ramadan period that began on 26 December 2030; projection is subject to moon sighting.') }], eidAlAdha: [{ date: '2031-04-02', ...estimate(2031) }] },
  { year: 2032, ramadan: [{ startDate: '2032-12-04', endDate: '2033-01-01', ...estimate(2032) }], eidAlFitr: [{ date: '2032-01-14', ...estimate(2032, 'Eid for the Ramadan period that began on 15 December 2031; projection is subject to moon sighting.') }], eidAlAdha: [{ date: '2032-03-22', ...estimate(2032) }] },
  { year: 2033, ramadan: [{ startDate: '2033-11-23', endDate: '2033-12-22', ...estimate(2033) }], eidAlFitr: [
    { date: '2033-01-02', ...estimate(2033, 'Eid for the Ramadan period that began on 4 December 2032; projection is subject to moon sighting.') },
    { date: '2033-12-23', ...estimate(2033) },
  ], eidAlAdha: [{ date: '2033-03-11', ...estimate(2033) }] },
  { year: 2034, ramadan: [{ startDate: '2034-11-12', endDate: '2034-12-11', ...estimate(2034) }], eidAlFitr: [{ date: '2034-12-12', ...estimate(2034) }], eidAlAdha: [{ date: '2034-03-01', ...estimate(2034) }] },
  { year: 2035, ramadan: [{ startDate: '2035-11-01', endDate: '2035-11-30', ...estimate(2035) }], eidAlFitr: [{ date: '2035-12-01', ...estimate(2035) }], eidAlAdha: [{ date: '2035-02-18', ...estimate(2035) }] },
  { year: 2036, ramadan: [{ startDate: '2036-10-20', endDate: '2036-11-18', ...estimate(2036) }], eidAlFitr: [{ date: '2036-11-19', ...estimate(2036) }], eidAlAdha: [{ date: '2036-02-07', ...estimate(2036) }] },
];
