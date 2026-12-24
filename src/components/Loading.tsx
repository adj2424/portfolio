'use client';

import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { Name } from '@/components/Name';
import { gsap, useGSAP } from '@/gsap-setup';
import { isMobileDevice } from '@/hooks/device';

const Loader = () => {
  const countDisplayRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const countDisplay = countDisplayRef.current;
      if (!countDisplay || !contextSafe || isMobileDevice()) return;

      const rect = countDisplay.getBoundingClientRect();
      const distance = window.innerWidth - rect.right - rect.width;
      let count = 0;
      let timeoutId: number;

      const finish = () => {
        gsap
          .timeline()
          .to(nameRef.current, { yPercent: -100, duration: 0.55, delay: 1 })
          .to(barRef.current, { height: '90vh', duration: 0.8 })
          .to(containerRef.current, { yPercent: -103, duration: 0.7, delay: -0.55 })
          .set(containerRef.current, { autoAlpha: 0 });
      };

      const load = contextSafe(() => {
        // finished loading and play enter animation
        if (count >= 100) {
          finish();
          return;
        }
        const d = Math.random();
        count = Math.min(100, count + Math.ceil(Math.sqrt(d) * (d > 0.7 ? 30 : 5)));
        countDisplay.textContent = `${count}%`;
        gsap.to(countDisplay, { x: (distance * count) / 100, duration: 1 });
        gsap.to(barRef.current, { xPercent: count, duration: 1 });
        timeoutId = window.setTimeout(load, 250);
      });

      load();
      return () => clearTimeout(timeoutId);
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      aria-hidden
      className="mob:hidden fixed w-full h-full text-black z-[4] bg-white overflow-hidden"
    >
      <div className="top-0 text-right mr-[3rem] mt-[3rem] overflow-hidden">
        <div ref={nameRef} className="text-2xl leading-[0.8]">
          <Name />
        </div>
      </div>
      <div ref={countDisplayRef} className="absolute bottom-0 left-[1rem] text-[8rem] overflow-hidden">
        0%
      </div>
      <div ref={barRef} className="absolute bottom-0 right-[100%] w-full h-[1rem] bg-accent"></div>
    </div>
  );
};

/** Plays the counting loader once, and only when the visit starts on the home page. */
export const Loading = () => {
  const [firstPath] = useState(usePathname());
  return firstPath === '/' ? <Loader /> : null;
};
