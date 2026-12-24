'use client';

import { useRef, useState } from 'react';
import { ContactFooter } from '@/components/ContactFooter';
import { gsap, useGSAP } from '@/gsap-setup';
import { isMobileDevice } from '@/hooks/device';
import { useLenis } from '@/providers/ScrollProvider';
import { getFontSize } from '@/utils';

export const Contact = () => {
  const container = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const [isHovering, setIsHovering] = useState(false);
  const [isInRange, setIsInRange] = useState(false);

  useGSAP(
    () => {
      if (!lenis) return;
      const txt2xl = getFontSize('.text-2xl') * (isMobileDevice() ? 0.5 : 0.9);
      gsap
        .timeline({
          scrollTrigger: {
            trigger: container.current,
            start: 'top top',
            end: '150% top',
            pin: true,
            scrub: 1
          }
        })
        .add(() => setIsInRange(lenis.direction === 1), 55)
        .to(textRef.current, { fontSize: txt2xl, duration: 65 }, 10)
        .to(leftRef.current, { xPercent: 100, duration: 80 }, 10)
        .to(rightRef.current, { xPercent: -100, duration: 80 }, 10)
        .addLabel('contact', 100) // where the header tab lands
        .to({}, {}, 100);
    },
    { dependencies: [lenis], scope: container, revertOnUpdate: true }
  );

  useGSAP(
    () => {
      const value = isInRange && isHovering ? 'LETS GET IN TOUCH' : 'INTERESTED?';
      gsap.to(textRef.current, { duration: 0.6, text: { value } });
    },
    { dependencies: [isHovering, isInRange], scope: container }
  );

  return (
    <div id="contact" ref={container} className="relative overflow-hidden">
      <div ref={leftRef} className="absolute left-[-51%] h-screen w-[51%] bg-light"></div>
      <div ref={rightRef} className="absolute right-[-51%] h-screen w-[51%] bg-light"></div>
      <div className="flex w-full h-screen items-center justify-center mix-blend-difference text-4xl overflow-hidden">
        <div
          ref={textRef}
          className="leading-none text-center mix-blend-difference"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          INTERESTED?
        </div>
      </div>
      <ContactFooter />
    </div>
  );
};
