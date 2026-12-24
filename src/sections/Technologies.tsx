'use client';

import { useRef } from 'react';
import { TechnologyRow } from '@/components/TechnologyRow';
import { gsap, useGSAP } from '@/gsap-setup';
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
        {technologies.map(({ name, short }) => (
          <TechnologyRow key={name} name={name} short={short} />
        ))}
      </div>
    </div>
  );
};
