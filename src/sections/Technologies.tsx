'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/gsap-setup';
import { useRoll } from '@/hooks/useRoll';
import { useLenis } from '@/providers/ScrollProvider';
import { getFontSize } from '@/utils';

/** `short` replaces `name` on mobile. */
const technologies: { name: string; short?: string }[] = [
  { name: 'REACT' },
  { name: 'ANGULAR' },
  { name: 'TAILWIND CSS' },
  { name: 'JAVASCRIPT' },
  { name: 'TYPESCRIPT' },
  { name: 'EXPRESS.JS' },
  { name: 'NEXT.JS' },
  { name: 'THREE.JS' },
  { name: 'REACT THREE FIBER' },
  { name: 'GSAP' },
  { name: 'PYTHON' },
  { name: 'JAVA' },
  { name: 'GO' },
  { name: 'SOLIDITY' },
  { name: 'HARDHAT' },
  { name: 'NOSQL' },
  { name: 'AMAZON WEB SERVICES', short: 'AWS' },
  { name: 'GOOGLE CLOUD PLATFORM', short: 'GCP' },
  { name: 'TERRAFORM' },
  { name: 'DOCKER' },
  { name: 'GIT' }
];

export const Technologies = () => {
  const titleRef = useRef<HTMLDivElement>(null);
  const remainingRef = useRef<HTMLDivElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const { rollIn, rollOut } = useRoll();

  useGSAP(
    () => {
      if (!lenis || !titleRef.current) return;
      const txtxl = getFontSize('.text-xl');
      // Not window.innerHeight: on phones that is shorter than h-screen while the browser toolbar is showing.
      const marginY = (titleRef.current.offsetHeight - txtxl) / 2;
      gsap
        .timeline({
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top top',
            end: '120% top',
            pin: true,
            scrub: 1
          }
        })
        .to(titleRef.current, { fontSize: `${txtxl}px`, duration: 55 }, 10)
        .fromTo(remainingRef.current, { y: 0, duration: 50 }, { y: -marginY, duration: 40 }, 50)
        .addLabel('technologies', 65) // where the header tab lands
        .to({}, {}, 100);
    },
    { dependencies: [lenis], scope: container, revertOnUpdate: true }
  );

  return (
    <div id="technologies" ref={container} className="mt-[18rem]">
      <div ref={titleRef} className="flex w-full h-screen items-center justify-center text-4xl overflow-hidden">
        TECHNOLOGIES
      </div>
      <div ref={remainingRef} className="flex flex-col items-center justify-center w-full">
        {technologies.map(({ name, short = name }) => {
          const label = (
            <>
              <span className="mob:hidden">{name}</span>
              <span className="desk:hidden">{short}</span>
            </>
          );

          // Rolls over to an orange bar on hover.
          return (
            <div
              key={name}
              className="h-[var(--text-xl)] w-full text-xl leading-none overflow-hidden"
              onMouseEnter={rollIn}
              onMouseLeave={rollOut}
            >
              <div data-roll className="flex flex-col items-center">
                <div>{label}</div>
                <div
                  aria-hidden
                  className="flex w-full justify-between bg-accent text-dark mob:mt-[3px] mob:justify-center"
                >
                  <div className="ml-[0.5rem] mob:hidden">SKILLS</div>
                  <div>{label}</div>
                  <div className="mr-[0.5rem] mob:hidden">SKILLS</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
