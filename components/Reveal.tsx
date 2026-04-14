'use client';

import { useEffect, useRef, useState, type ReactNode, type ElementType } from 'react';

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** extra delay (ms) to stagger. 0 = immediate */
  delay?: number;
  /** if true, trigger on mount (for hero stagger) instead of waiting for scroll */
  immediate?: boolean;
};

/**
 * Wrap children with the `.reveal` class. On first intersection (or mount if
 * `immediate`), add `.in` to trigger the opacity/translateY transition defined
 * in globals.css.
 */
export default function Reveal({
  children,
  as: Tag = 'div',
  className = '',
  delay = 0,
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (immediate) {
      const t = setTimeout(() => setVisible(true), delay);
      return () => clearTimeout(t);
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => setVisible(true), delay);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay, immediate]);

  return (
    <Tag
      ref={ref as React.RefObject<HTMLElement>}
      className={`reveal${visible ? ' in' : ''}${className ? ' ' + className : ''}`}
    >
      {children}
    </Tag>
  );
}
