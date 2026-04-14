import SectionHead from './SectionHead';
import Ledger from './Ledger';
import Reveal from './Reveal';
import { storyParagraphs } from '@/data/story';

/** Replace __text__ markers (in data strings) with <em> tags. */
function renderWithEmphasis(text: string) {
  const parts = text.split(/__(.+?)__/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <em key={i} className="italic text-broth">
        {part}
      </em>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

export default function Story() {
  return (
    <section id="story" className="py-20 border-b-[1.5px] border-ink relative">
      <SectionHead number="01 — Cerita">
        Awalnya cuma <em className="italic text-broth font-light">gerobak biru</em> di depan rumah.
      </SectionHead>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-[60px] items-start">
        <Reveal>
          {storyParagraphs.map((p, i) => (
            <p
              key={i}
              className={`
                text-[19px] leading-[1.6]
                ${i === 0 ? 'dropcap' : 'mt-4'}
              `}
            >
              {renderWithEmphasis(p)}
            </p>
          ))}
        </Reveal>

        <Ledger />
      </div>
    </section>
  );
}
