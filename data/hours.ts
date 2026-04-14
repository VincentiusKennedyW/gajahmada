export type HoursRow = {
  /** Sunday=0 .. Saturday=6 (matches Date.prototype.getDay) */
  day: number;
  label: string;
  hours: string;
  closed?: boolean;
};

export const hours: HoursRow[] = [
  { day: 0, label: 'Minggu',  hours: '07.00 — 14.00' },
  { day: 1, label: 'Senin',   hours: '— Tutup —', closed: true },
  { day: 2, label: 'Selasa',  hours: '06.30 — 21.00' },
  { day: 3, label: 'Rabu',    hours: '06.30 — 21.00' },
  { day: 4, label: 'Kamis',   hours: '06.30 — 21.00' },
  { day: 5, label: 'Jumat',   hours: '06.30 — 22.00' },
  { day: 6, label: 'Sabtu',   hours: '06.30 — 22.00' },
];
