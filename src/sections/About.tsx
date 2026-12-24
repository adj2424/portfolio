'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { Name } from '@/components/Name';
import { gsap, ScrollTrigger, useGSAP } from '@/gsap-setup';
import { useIsMobile } from '@/hooks/device';
import { useAge } from '@/hooks/today';
import { useLenis } from '@/providers/ScrollProvider';
import { getFontSize, rowNumber } from '@/utils';

/** The biography. */
const useBio = () => {
  const age = useAge();
  return [
    <Fragment key="intro">
      I&apos;M <Name />, A {age} YEAR OLD FULL STACK DEVELOPER WHO GRADUATED FROM VIRGINIA TECH. I
      LOVE SOLVING PROBLEMS AND BUILDING NEW THINGS.
    </Fragment>,
    'FROM CREATING DYNAMIC WEB EXPERIENCES TO DEVELOPING CLOUD NATIVE MICROSERVICES, I AIM TO PROVIDE MY SERVICES TO ANY DISCIPLINE.',
    'I HAVE EXPANDED MY TECHNICAL EXPERTISE WITH MY YEARS OF EXPERIENCE WORKING WITH SAS, PERATON, CAPTECH, LPL FINANCIAL, CAPITAL ONE, AND MORE.'
  ];
};

// Loaded on demand so phones never download Matter.js.
const loadPhysics = async () => {
  const [{ createPillScene }, { getScrollDrops, startingPills }] = await Promise.all([
    import('@/physics/createPillScene'),
    import('@/physics/pills')
  ]);
  return { createPillScene, getScrollDrops, startingPills };
};

/** Falling pills over the text. Pins for the same distance as the timeline in AboutDesktop. */
const Matter = () => {
  const container = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [physics, setPhysics] = useState<Awaited<ReturnType<typeof loadPhysics>> | null>(null);

  useEffect(() => {
    let isUnmounted = false;
    loadPhysics().then(loaded => {
      if (!isUnmounted) setPhysics(loaded);
    });
    return () => {
      isUnmounted = true;
    };
  }, []);

  useGSAP(
    () => {
      if (!physics) return;
      const { createPillScene, getScrollDrops, startingPills } = physics;
      const scene = createPillScene(canvasRef.current!, { width: window.innerWidth, height: window.innerHeight });
      scene.place(startingPills, window.innerHeight - 100);

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: 'top top',
          end: '750% top',
          pin: true,
          scrub: 1
        }
      });
      for (const { at, pills } of getScrollDrops()) {
        let hasDropped = false;
        timeline.add(() => {
          if (!hasDropped) scene.drop(pills);
          hasDropped = true;
        }, at);
      }
      timeline.to({}, {}, 100);

      // This loads after the sections below have registered their pins, so put the triggers back in page order.
      ScrollTrigger.sort();
      ScrollTrigger.refresh();

      return scene.destroy;
    },
    { dependencies: [physics], scope: container, revertOnUpdate: true }
  );

  return (
    <div ref={container} className="absolute z-[1]">
      <canvas ref={canvasRef} className="w-full h-screen "></canvas>
    </div>
  );
};

const AboutDesktop = () => {
  const lenis = useLenis();
  const bio = useBio();
  const containerRef = useRef<HTMLDivElement>(null);

  // https://www.youtube.com/watch?v=l0aI8Ecumy8
  useGSAP(
    () => {
      if (!lenis) return;
      const txt2xl = getFontSize('.text-2xl');

      // timeline for about text and pinning
      gsap
        .timeline({
          scrollTrigger: {
            trigger: '.slider',
            start: 'top top',
            end: '750% top',
            pin: true,
            scrub: 1
          }
        })
        .to('.about', { fontSize: txt2xl, duration: 9 }, 4)
        .to('.slider', { xPercent: (-(100 + 330) / 530) * 100, duration: 74 }, 14) // xPercent is -(w-screen + slide width)/total width * 100
        .to('.works', { fontSize: txt2xl, duration: 9 }, 88)
        // where the header tabs land
        .addLabel('about', 14)
        .addLabel('works', 100)
        // to make start time a percentage out of 100 from total duration
        // start time + duration cannot be greater than 100 or it will change timeline
        .to({}, {}, 100);
    },
    { dependencies: [lenis], scope: containerRef, revertOnUpdate: true }
  );

  return (
    <div id="about" ref={containerRef} className="relative overflow-hidden mt-[18rem]">
      <Matter />
      <div className="slider flex w-[530vw] select-none pointer-events-none">
        <div className="about flex w-screen h-screen justify-center items-center text-4xl">ABOUT</div>
        <div className="relative flex items-center w-[330vw] text-lg leading-tight justify-between pr-[50vw]">
          {bio.map((statement, i) => (
            <div key={i} className="flex w-[70vw] items-center">
              <div className="mr-[5vw]">{rowNumber(i)}</div>
              <div>{statement}</div>
            </div>
          ))}
        </div>
        <div className="works relative flex w-screen h-screen justify-center items-center text-4xl">WORKS</div>
      </div>
    </div>
  );
};

const HIDDEN_CLIP = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
const REVEALED_CLIP = 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)';

const AboutMobile = () => {
  const lenis = useLenis();
  const containerRef = useRef<HTMLDivElement>(null);
  const slide1Ref = useRef<HTMLDivElement>(null);
  const slide2Ref = useRef<HTMLDivElement>(null);
  const slide3Ref = useRef<HTMLDivElement>(null);
  const descriptions = useBio();

  useGSAP(
    () => {
      if (!lenis) return;

      gsap
        .timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: '300% top',
            scrub: 1,
            pin: true,
            anticipatePin: 1
          }
        })
        .to(
          slide1Ref.current,
          {
            clipPath: REVEALED_CLIP,
            duration: 30
          },
          15
        )
        .to(
          slide2Ref.current,
          {
            clipPath: REVEALED_CLIP,
            duration: 30
          },
          60
        )
        .to({}, {}, 110);
    },
    { dependencies: [lenis], scope: containerRef, revertOnUpdate: true }
  );

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-dark">
      <div
        ref={slide1Ref}
        className="absolute flex w-full h-full justify-center items-center text-center z-[3] bg-dark"
        style={{ clipPath: HIDDEN_CLIP }}
      >
        <div className="w-[80%] text-xl">{descriptions[0]}</div>
      </div>
      <div
        ref={slide2Ref}
        className="absolute flex w-full h-full justify-center items-center text-center z-[2] bg-light"
        style={{ clipPath: HIDDEN_CLIP }}
      >
        <div className="w-[80%] text-xl text-dark">{descriptions[1]}</div>
      </div>
      <div
        ref={slide3Ref}
        className="absolute flex w-full h-full justify-center items-center text-center z-[1] bg-dark"
        style={{ clipPath: HIDDEN_CLIP }}
      >
        <div className="w-[80%] text-xl">{descriptions[2]}</div>
      </div>
    </div>
  );
};

export const About = () => (useIsMobile() ? <AboutMobile /> : <AboutDesktop />);
