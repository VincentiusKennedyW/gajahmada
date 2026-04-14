import type { Dish } from '@/data/menu';
import BatikDivider from './BatikDivider';
import Reveal from './Reveal';

type Props = { dish: Dish };

export default function DishCard({ dish }: Props) {
  const isHero = !!dish.hero;

  // Grid span
  const colSpan = isHero
    ? 'col-span-12 lg:col-span-8'
    : 'col-span-12 md:col-span-6 lg:col-span-4';

  // Card bg + text color
  const cardStyle = isHero
    ? 'text-cream bg-gradient-to-b from-broth to-broth-deep p-9'
    : 'bg-cream text-ink p-7';

  return (
    <Reveal
      as="article"
      className={`
        ${colSpan}
        ${cardStyle}
        border-[1.5px] border-ink
        relative
        transition-[transform,box-shadow] duration-[350ms] ease-[cubic-bezier(.2,.8,.2,1)]
        hover:-translate-x-[3px] hover:-translate-y-1 hover:shadow-hard
      `}
    >
      {dish.tag && (
        <span
          className="
            absolute -top-2.5 right-[18px]
            bg-broth text-cream px-2.5 py-1
            font-mono text-[10px] tracking-[.18em] uppercase
            border-[1.5px] border-ink
          "
        >
          {dish.tag}
        </span>
      )}

      <div
        className={`
          font-mono text-[11px] tracking-[.2em] uppercase
          ${isHero ? 'text-[rgba(250,244,223,.7)]' : 'text-ink-soft'}
        `}
      >
        {dish.number}
      </div>

      <h3
        className={`
          font-display font-[380]
          ${isHero ? 'text-[64px] leading-[.92]' : 'text-[34px] leading-none'}
          mt-1.5 mb-1 tracking-[-.02em]
        `}
      >
        {dish.name}
        {dish.nameItalic && (
          <>
            {' '}
            <em
              className={`
                italic font-light
                ${isHero ? 'text-turmeric' : 'text-broth'}
              `}
            >
              {dish.nameItalic}
            </em>
          </>
        )}
        {dish.nameAfter && <> {dish.nameAfter}</>}
      </h3>

      <div
        className={`
          font-hand text-[22px]
          ${isHero ? 'text-[rgba(250,244,223,.7)]' : 'text-ink-soft'}
        `}
      >
        {dish.tagline}
      </div>

      {dish.batik && <BatikDivider />}

      <p
        className={`
          mt-3.5 mb-[18px] leading-[1.55]
          ${isHero ? 'text-[17px] max-w-[42ch]' : 'text-[15px]'}
        `}
      >
        {dish.description}
      </p>

      <div
        className={`
          flex justify-between items-end
          border-t border-dashed pt-3
          ${isHero ? 'border-[rgba(250,244,223,.3)]' : 'border-[rgba(26,19,11,.35)]'}
        `}
      >
        <span
          className={`
            font-display text-[30px] font-[340] leading-none
            ${isHero ? 'text-turmeric' : ''}
          `}
        >
          {dish.price}
        </span>
        {dish.heat && (
          <span
            className={`
              font-mono text-[10px] tracking-[.18em]
              ${dish.heatTurmeric ? 'text-turmeric' : 'text-chili'}
            `}
          >
            {dish.heat}
          </span>
        )}
      </div>
    </Reveal>
  );
}
