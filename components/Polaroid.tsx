import Reveal from './Reveal';
import type { FamilyPolaroid } from '@/data/family';

function Gerobak() {
  return (
    <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full">
      <rect width="200" height="250" fill="#E1D3AE" />
      <rect x="30" y="120" width="140" height="60" fill="#7C1F18" stroke="#1A130B" strokeWidth="2" />
      <rect x="40" y="100" width="120" height="20" fill="#4F1410" stroke="#1A130B" strokeWidth="2" />
      <text
        x="100"
        y="115"
        textAnchor="middle"
        fontFamily="Fraunces"
        fontSize="10"
        fill="#D9A41A"
        fontStyle="italic"
      >
        MIE AYAM
      </text>
      <circle cx="55" cy="200" r="18" fill="#1A130B" />
      <circle cx="55" cy="200" r="8" fill="#E1D3AE" />
      <circle cx="145" cy="200" r="18" fill="#1A130B" />
      <circle cx="145" cy="200" r="8" fill="#E1D3AE" />
      <circle cx="100" cy="80" r="14" fill="#1A130B" />
      <rect x="86" y="92" width="28" height="36" fill="#FAF4DF" stroke="#1A130B" strokeWidth="1.5" />
      <path d="M70 95 Q 65 80, 70 70 Q 75 60, 70 50" stroke="#1A130B" strokeWidth="1.2" fill="none" opacity=".5" />
    </svg>
  );
}

function BowlHands() {
  return (
    <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full">
      <rect width="200" height="250" fill="#E1D3AE" />
      <ellipse cx="100" cy="180" rx="65" ry="14" fill="#1A130B" opacity=".2" />
      <path d="M40 160 Q 100 110, 160 160 L 150 200 Q 100 220, 50 200 Z" fill="#FAF4DF" stroke="#1A130B" strokeWidth="2" />
      <ellipse cx="100" cy="160" rx="58" ry="10" fill="#D9A41A" />
      <path d="M20 160 Q 35 150, 50 160 L 50 175 Q 35 178, 20 175 Z" fill="#7C1F18" stroke="#1A130B" strokeWidth="1.5" />
      <path d="M180 160 Q 165 150, 150 160 L 150 175 Q 165 178, 180 175 Z" fill="#7C1F18" stroke="#1A130B" strokeWidth="1.5" />
      <path d="M60 155 Q 100 130, 140 155" stroke="#FAF4DF" strokeWidth="1.5" fill="none" />
      <path d="M70 150 Q 100 125, 130 150" stroke="#FAF4DF" strokeWidth="1.5" fill="none" />
      <path d="M85 110 Q 80 95, 85 80" stroke="#1A130B" strokeWidth="1.2" fill="none" opacity=".5" />
      <path d="M115 110 Q 120 95, 115 80" stroke="#1A130B" strokeWidth="1.2" fill="none" opacity=".5" />
    </svg>
  );
}

function PangsitFolding() {
  return (
    <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full">
      <rect width="200" height="250" fill="#E1D3AE" />
      <rect x="20" y="140" width="160" height="80" fill="#FAF4DF" stroke="#1A130B" strokeWidth="1.5" />
      <g fill="#D9A41A" stroke="#1A130B" strokeWidth="1.2">
        <path d="M40 160 L 60 156 L 68 168 L 60 180 L 44 178 L 36 170 Z" />
        <path d="M80 158 L 100 154 L 108 166 L 100 178 L 84 176 L 76 168 Z" />
        <path d="M120 162 L 140 158 L 148 170 L 140 182 L 124 180 L 116 172 Z" />
        <path d="M58 195 L 78 191 L 86 203 L 78 215 L 62 213 L 54 205 Z" />
        <path d="M100 198 L 120 194 L 128 206 L 120 218 L 104 216 L 96 208 Z" />
      </g>
      <path d="M100 60 Q 130 70, 140 110 Q 145 130, 130 140 L 110 138 Q 100 120, 95 100 Z" fill="#7C1F18" stroke="#1A130B" strokeWidth="1.5" />
    </svg>
  );
}

const sceneMap = {
  gerobak: Gerobak,
  'bowl-hands': BowlHands,
  'pangsit-folding': PangsitFolding,
} as const;

export default function Polaroid({ data }: { data: FamilyPolaroid }) {
  const Scene = sceneMap[data.scene];
  const innerTransform = `rotate(${data.rotate}deg)${
    data.translateY ? ` translateY(${data.translateY}px)` : ''
  }`;

  return (
    <Reveal>
      <div
        style={{ transform: innerTransform }}
        className="
          bg-cream px-3.5 pt-3.5 pb-14
          border border-[rgba(26,19,11,.2)]
          shadow-paper relative
        "
      >
        <div
          className="aspect-[4/5] relative overflow-hidden border border-[rgba(26,19,11,.18)]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 30% 30%, rgba(124,31,24,.25), transparent 50%), radial-gradient(circle at 70% 70%, rgba(217,164,26,.3), transparent 55%), linear-gradient(180deg, #E1D3AE, #EADFC2)',
          }}
        >
          <Scene />
        </div>
        <div className="font-hand text-[22px] leading-none text-ink-soft absolute left-[18px] bottom-[18px] right-[18px]">
          {data.caption}
          <small className="block font-mono text-[9px] tracking-[.18em] text-ink-soft mt-1.5 opacity-70">
            {data.location}
          </small>
        </div>
      </div>
    </Reveal>
  );
}
