/**
 * Hero bowl illustration — inline SVG with steam animation.
 * Positioning handled by parent.
 */
export default function BowlIllustration() {
  return (
    <div
      aria-hidden="true"
      className="
        relative md:absolute md:right-[-40px] md:top-[140px]
        w-[90%] md:w-[520px] md:max-w-[55vw]
        mx-auto md:mx-0 mt-[30px] md:mt-0 -mb-[10px] md:mb-0
        pointer-events-none
        [filter:drop-shadow(0_30px_30px_rgba(79,20,16,.18))]
      "
    >
      <svg viewBox="0 0 520 520" className="w-full h-auto block">
        {/* steam */}
        <g className="[transform-origin:center_bottom]" transform="translate(0,-10)">
          <path
            d="M200 90 C 180 60, 220 50, 200 20 C 180 -10, 220 -20, 210 -50"
            stroke="#1A130B"
            strokeWidth="1.4"
            fill="none"
            strokeLinecap="round"
            opacity=".55"
            style={{ animation: 'steam 4.5s ease-in-out infinite' }}
          />
          <path
            d="M260 80 C 240 50, 280 40, 260 10 C 240 -20, 280 -30, 270 -60"
            stroke="#1A130B"
            strokeWidth="1.4"
            fill="none"
            strokeLinecap="round"
            opacity=".4"
            style={{ animation: 'steam 4.5s ease-in-out infinite', animationDelay: '-1.2s' }}
          />
          <path
            d="M320 100 C 300 70, 340 60, 320 30 C 300 0, 340 -10, 330 -40"
            stroke="#1A130B"
            strokeWidth="1.4"
            fill="none"
            strokeLinecap="round"
            opacity=".5"
            style={{ animation: 'steam 4.5s ease-in-out infinite', animationDelay: '-2.6s' }}
          />
        </g>

        {/* bowl shadow */}
        <ellipse cx="260" cy="280" rx="220" ry="38" fill="#1A130B" opacity=".18" />
        {/* bowl body */}
        <path
          d="M40 250 Q 260 130 480 250 L 460 410 Q 260 470 60 410 Z"
          fill="#FAF4DF"
          stroke="#1A130B"
          strokeWidth="3"
        />
        {/* bowl pattern */}
        <g stroke="#7C1F18" strokeWidth="3" fill="none">
          <path d="M70 360 Q 260 410 450 360" />
          <circle cx="120" cy="380" r="6" fill="#7C1F18" />
          <circle cx="200" cy="395" r="6" fill="#7C1F18" />
          <circle cx="320" cy="395" r="6" fill="#7C1F18" />
          <circle cx="400" cy="380" r="6" fill="#7C1F18" />
        </g>
        {/* broth */}
        <ellipse cx="260" cy="252" rx="210" ry="32" fill="#D9A41A" />
        <ellipse cx="260" cy="248" rx="210" ry="30" fill="#E8B83A" />
        {/* noodles */}
        <g stroke="#F2E7CE" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity=".95">
          <path d="M120 240 C 160 220, 200 270, 240 240 S 320 220, 360 250 S 420 230, 450 245" />
          <path d="M100 250 C 150 240, 190 280, 240 250 S 320 240, 370 260 S 420 250, 460 255" />
          <path d="M130 235 C 180 215, 220 260, 270 235 S 350 215, 400 240" />
          <path d="M150 245 Q 260 215, 380 245" />
          <path d="M110 245 Q 260 225, 410 250" />
        </g>
        {/* chicken topping */}
        <g>
          <path
            d="M210 230 Q 230 215, 260 222 Q 285 230, 280 245 Q 250 252, 220 248 Z"
            fill="#7C1F18"
            stroke="#4F1410"
            strokeWidth="2"
          />
          <path d="M220 232 Q 240 220, 268 226" stroke="#D9A41A" strokeWidth="1.5" fill="none" opacity=".7" />
        </g>
        {/* scallions */}
        <g fill="#3A6B2C">
          <ellipse cx="180" cy="240" rx="6" ry="2" transform="rotate(20 180 240)" />
          <ellipse cx="300" cy="235" rx="6" ry="2" transform="rotate(-15 300 235)" />
          <ellipse cx="340" cy="248" rx="5" ry="2" transform="rotate(40 340 248)" />
          <ellipse cx="160" cy="255" rx="5" ry="2" transform="rotate(-30 160 255)" />
          <ellipse cx="380" cy="240" rx="6" ry="2" transform="rotate(10 380 240)" />
          <ellipse cx="240" cy="252" rx="5" ry="2" transform="rotate(60 240 252)" />
        </g>
        {/* pangsit goreng */}
        <g>
          <path
            d="M340 200 L 380 195 L 395 215 L 380 235 L 350 232 L 335 220 Z"
            fill="#D9A41A"
            stroke="#4F1410"
            strokeWidth="2"
          />
          <path
            d="M345 208 L 388 205 M 348 222 L 384 220"
            stroke="#7C1F18"
            strokeWidth="1"
            opacity=".5"
          />
        </g>
        {/* chopsticks */}
        <g stroke="#4F1410" strokeWidth="6" strokeLinecap="round">
          <line x1="430" y1="150" x2="290" y2="240" />
          <line x1="445" y1="160" x2="305" y2="252" />
        </g>
        <g fill="#7C1F18">
          <rect x="425" y="142" width="22" height="8" rx="2" transform="rotate(-32 436 146)" />
          <rect x="440" y="152" width="22" height="8" rx="2" transform="rotate(-32 451 156)" />
        </g>
      </svg>
    </div>
  );
}
