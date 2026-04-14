'use client';

import { useEffect, useState } from 'react';
import { hours } from '@/data/hours';
import { jakartaNow } from '@/lib/time';

export default function HoursTable() {
  // Render-safe default (matches the "Selasa" highlight used in the static HTML),
  // then patched with real time after mount.
  const [clock, setClock] = useState('--:--');
  const [today, setToday] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => {
      const { hh, mm, day } = jakartaNow();
      setClock(`${hh}:${mm}`);
      setToday(day);
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div id="hours" className="border-[1.5px] border-ink bg-cream">
      <div className="bg-ink text-cream px-[22px] py-3.5 font-mono text-[11px] tracking-[.22em] uppercase flex justify-between">
        <span>Jam Buka</span>
        <span className="text-turmeric">
          Sekarang · <span>{clock}</span>
        </span>
      </div>

      {hours.map((row, i) => {
        const isToday = today === row.day;
        const isLast = i === hours.length - 1;
        return (
          <div
            key={row.day}
            className={`
              grid grid-cols-[1fr_auto] gap-3.5 px-[22px] py-3.5
              font-mono text-[13px] tracking-[.04em] uppercase
              ${isLast ? '' : 'border-b border-dashed border-[rgba(26,19,11,.35)]'}
              ${isToday ? 'bg-turmeric text-ink' : ''}
              ${row.closed && !isToday ? 'text-ink-soft' : ''}
            `}
          >
            <span>
              {row.label}
              {isToday && (
                <em className="not-italic opacity-70 ml-1.5">— hari ini</em>
              )}
            </span>
            <span className={row.closed && !isToday ? 'text-ink-soft' : ''}>
              {row.hours}
            </span>
          </div>
        );
      })}
    </div>
  );
}
