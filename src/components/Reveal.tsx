'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/gsap-setup';

interface RevealProps {
  className?: string;
  children: React.ReactNode;
}

/** Fades its content up the first time it scrolls into view. Does nothing for visitors who prefer less motion. */
export const Reveal = ({ className, children }: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from(ref.current, {
          y: 60,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true }
        });
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};
