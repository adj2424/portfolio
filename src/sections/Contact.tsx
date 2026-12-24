'use client';

import { useRef, useState } from 'react';
import { Name } from '@/components/Name';
import { RollingLink } from '@/components/RollingLink';
import { gsap, useGSAP } from '@/gsap-setup';
import { isMobileDevice } from '@/hooks/device';
import { useYear } from '@/hooks/today';
import { useRoll } from '@/hooks/useRoll';
import { useCursor } from '@/providers/CursorProvider';
import { useLenis } from '@/providers/ScrollProvider';
import { getFontSize } from '@/utils';

const socials = [
  { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/alanjiang24/' },
  { label: 'INSTAGRAM', href: 'https://www.instagram.com/alanjiang24/' },
  { label: 'GITHUB', href: 'https://www.github.com/adj2424' }
];

export const Contact = () => {
  const container = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const year = useYear();
  const { rollIn, rollOut } = useRoll();
  const { setHovering: setCursorHovering } = useCursor();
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
    // The footer's underscore blends with this background. While pinned, nothing behind the section counts.
    <div id="contact" ref={container} className="relative overflow-hidden bg-dark">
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
      {/* Three columns of small print, stacked and centered on mobile. */}
      <div className="absolute flex flex-col bottom-[24px] w-full text-md text-dark">
        <div className="flex flex-wrap w-full justify-center items-center">
          <div style={{ width: 'clamp(225px, 30%, 33.33%)' }} className="text-left mob:text-center">
            {/* The dark text can't be seen until the light panels slide in behind it. Darken hides the red underscore until then too. */}
            <span className="[&>span]:mix-blend-darken">
              <Name />
            </span>
          </div>
          <div style={{ width: 'clamp(325px, 30%, 33.33%)' }}>
            <div
              className="h-[calc(var(--text-md)*1.5)] overflow-hidden text-center"
              onMouseEnter={e => {
                rollIn(e);
                setCursorHovering(true);
              }}
              onMouseLeave={e => {
                rollOut(e);
                setCursorHovering(false);
              }}
            >
              <div data-roll className="flex flex-col">
                <a
                  href="mailto:adj2424@gmail.com"
                  target="_blank"
                  aria-label="Send email to adj2424@gmail.com"
                  rel="noopener noreferrer"
                >
                  ADJ2424@GMAIL.COM
                </a>
                <a
                  aria-hidden
                  className="text-accent"
                  tabIndex={-1}
                  href="mailto:adj2424@gmail.com"
                  target="_blank"
                  aria-label="Send email to adj2424@gmail.com"
                  rel="noopener noreferrer"
                >
                  ADJ2424@GMAIL.COM
                </a>
              </div>
            </div>
          </div>
          <div style={{ width: 'clamp(250px, 30%, 33.33%)' }} className="text-right mob:text-center">
            DESIGNED & CODED BY ME
          </div>
        </div>
        <div className="flex flex-wrap w-full justify-center items-center">
          <div style={{ width: 'clamp(225px, 30%, 50%)' }} className="text-left mob:text-center">
            SOFTWARE ENGINEER
          </div>
          <div style={{ width: 'clamp(325px, 30%, 33.33%)' }} className="flex justify-center">
            <div style={{ width: 'clamp(325px, 80%, 100%)' }} className="flex justify-around">
              {socials.map(social => (
                <RollingLink key={social.label} {...social} />
              ))}
            </div>
          </div>
          <div style={{ width: 'clamp(225px, 30%, 50%)' }} className="text-right mob:text-center">
            © ALAN JIANG {year}
          </div>
        </div>
      </div>
    </div>
  );
};
