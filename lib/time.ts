/**
 * Return current hour/minute/day in Asia/Jakarta timezone.
 * Using Intl.DateTimeFormat ensures consistency regardless of browser TZ.
 */
export function jakartaNow(): { hh: string; mm: string; day: number } {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hour12: false,
  });
  const parts = fmt.formatToParts(now);
  const hh = parts.find((p) => p.type === 'hour')?.value ?? '00';
  const mm = parts.find((p) => p.type === 'minute')?.value ?? '00';

  // getDay() in Asia/Jakarta via adjusted date
  const jktString = now.toLocaleString('en-US', { timeZone: 'Asia/Jakarta' });
  const day = new Date(jktString).getDay();

  return { hh: hh.padStart(2, '0'), mm: mm.padStart(2, '0'), day };
}
