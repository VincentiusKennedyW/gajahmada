import type { ReactNode } from 'react';
import Reveal from './Reveal';

type SectionHeadProps = {
  number: string;   // e.g. "01 — Cerita"
  children: ReactNode; // heading content (may include <em>)
};

export default function SectionHead({ number, children }: SectionHeadProps) {
  return (
    <Reveal className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-3.5 md:gap-10 mb-12 items-start">
      <div className="font-mono text-[11px] tracking-[.2em] uppercase text-broth border-t-[1.5px] border-broth pt-2">
        {number}
      </div>
      <h2 className="font-display-softer text-[clamp(40px,6vw,78px)] leading-[.95] m-0 tracking-[-.025em] font-[340]">
        {children}
      </h2>
    </Reveal>
  );
}
