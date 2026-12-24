'use client';

import Image from 'next/image';
import { useRef } from 'react';
import portrait from '../../public/pfp.jpg';
import { gsap, useGSAP } from '@/gsap-setup';

// Sized in em so it scales with the name beside it.
const Star = () => (
  <svg
    aria-hidden
    className="star shrink-0 w-[0.5em] h-[0.5em] stroke-accent"
    viewBox="0 0 100 100"
    strokeWidth="11"
  >
    <path d="M50 0V100M0 50H100M14.64 14.64L85.36 85.36M85.36 14.64L14.64 85.36" />
  </svg>
);

export const Hero = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Every copy moves left by one copy's width, then starts over.
      gsap.fromTo('.marquee', { x: 0 }, { x: (_, name) => -name.clientWidth, duration: 30, repeat: -1, ease: 'none' });
      gsap.to('.star', { rotation: 360, duration: 12, repeat: -1, ease: 'none' });
    },
    { scope: container }
  );

  return (
    <>
      <div
        ref={container}
        id="hero"
        className="relative w-full h-screen flex items-center justify-center overflow-x-hidden"
      >
        <Image className="w-[26rem] z-[1]" src={portrait} alt="Alan Jiang" sizes="26rem" preload />
        <div className="absolute flex text-2xl left-0 leading-[1] whitespace-nowrap">
          {/* Three copies, so wide screens stay filled up to the moment the loop restarts. */}
          {[0, 1, 2].map(copy => (
            <div
              key={copy}
              aria-hidden={copy > 0}
              className="marquee flex items-center gap-[8rem] pr-[8rem] whitespace-nowrap"
            >
              <div>ALAN</div>
              <div>JIANG</div>
              <Star />
            </div>
          ))}
        </div>
        <div className="flex absolute w-[92%] bottom-[24px] justify-between text-md">
          <div>SOFTWARE ENGINEER</div>
          <div className="flex flex-col items-center fill-accent text-accent">
            <div className="mx-[3rem]">SCROLL</div>
            <div className="w-[2rem] h-[2rem] mt-[8px]">
              <svg id="scroll" viewBox="0 0 20 11">
                <g transform="translate(-180.000000, -6684.000000)">
                  <g transform="translate(56.000000, 160.000000)">
                    <path d="M144,6525.39 L142.594,6524 L133.987,6532.261 L133.069,6531.38 L133.074,6531.385 L125.427,6524.045 L124,6525.414 C126.113,6527.443 132.014,6533.107 133.987,6535 C135.453,6533.594 134.024,6534.965 144,6525.39"></path>
                  </g>
                </g>
              </svg>
            </div>
          </div>
          <div className="text-right">FULL STACK DEVELOPER</div>
        </div>
      </div>
    </>
  );
};
