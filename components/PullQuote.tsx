import Reveal from './Reveal';
import { pullQuote } from '@/data/story';

function renderWithEmphasis(text: string) {
  const parts = text.split(/__(.+?)__/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <em key={i} className="italic">
        {part}
      </em>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

export default function PullQuote() {
  return (
    <Reveal className="mt-[60px] mx-auto max-w-[900px] text-center">
      <blockquote
        className="
          font-display italic font-light
          text-[clamp(30px,4vw,52px)] leading-[1.1] m-0
          tracking-[-.02em] text-ink
        "
      >
        <span className="text-broth text-[1.4em] align-[-.15em]">“</span>
        {renderWithEmphasis(pullQuote.text)}
        <span className="text-broth text-[1.4em] align-[-.15em]">”</span>
      </blockquote>
      <cite className="block mt-5 font-mono text-[11px] tracking-[.22em] uppercase text-ink-soft not-italic">
        {pullQuote.cite}
      </cite>
    </Reveal>
  );
}
