import Reveal from './Reveal';
import { recipe, recipeHead } from '@/data/recipe';

export default function Ledger() {
  return (
    <Reveal as="aside">
      <div
        className="
          ledger-tab
          bg-cream border-[1.5px] border-ink p-6
          shadow-hard2 relative
        "
        style={{ transform: 'rotate(.4deg)' }}
      >
        <div className="font-hand text-[28px] text-broth-deep leading-none mb-1.5">
          {recipeHead}
        </div>
        <ul className="list-none p-0 pt-2 m-0">
          {recipe.map((line, i) => (
            <li
              key={i}
              className={`
                flex justify-between gap-3.5 py-2.5
                font-mono text-[13px]
                ${
                  i === recipe.length - 1
                    ? ''
                    : 'border-b border-dashed border-[rgba(26,19,11,.35)]'
                }
              `}
            >
              <span>{line.label}</span>
              <b className="font-medium text-broth">{line.value}</b>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
