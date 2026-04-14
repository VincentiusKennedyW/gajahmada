/**
 * Three small batik-motif SVG dots used as a divider inside the hero DishCard.
 */
export default function BatikDivider() {
  return (
    <div aria-hidden="true" className="flex gap-1.5 opacity-55 my-3.5 mt-0">
      <svg viewBox="0 0 20 20" className="w-[18px] h-[18px]">
        <circle cx="10" cy="10" r="3" fill="none" stroke="#D9A41A" strokeWidth="1.4" />
        <circle cx="10" cy="10" r="7" fill="none" stroke="#D9A41A" strokeWidth="1" />
      </svg>
      <svg viewBox="0 0 20 20" className="w-[18px] h-[18px]">
        <path
          d="M2 10 Q 10 2, 18 10 Q 10 18, 2 10 Z"
          fill="none"
          stroke="#D9A41A"
          strokeWidth="1.2"
        />
      </svg>
      <svg viewBox="0 0 20 20" className="w-[18px] h-[18px]">
        <circle cx="10" cy="10" r="3" fill="none" stroke="#D9A41A" strokeWidth="1.4" />
        <circle cx="10" cy="10" r="7" fill="none" stroke="#D9A41A" strokeWidth="1" />
      </svg>
    </div>
  );
}
