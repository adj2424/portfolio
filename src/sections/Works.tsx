'use client';

import { Fragment, useRef } from 'react';
import { ExternalLink } from '@/components/ExternalLink';
import { gsap, useGSAP } from '@/gsap-setup';
import { useIsMobile } from '@/hooks/device';
import { useCursor } from '@/providers/CursorProvider';
import { useLenis } from '@/providers/ScrollProvider';
import { getFontSize, remToPixels, rowNumber } from '@/utils';

interface Work {
  name: string;
  /** Opens in a new tab: the live site, or the code when there isn't one. */
  site: string;
  image: string;
  /** `short` replaces `name` on mobile. */
  tech: { name: string; short?: string }[];
}

const works: Work[] = [
  {
    name: 'NFT MINTER',
    site: 'https://nft-minter-polygon.vercel.app/',
    image: '/nft.png',
    tech: [{ name: 'Web3' }, { name: 'Blockchain' }, { name: 'Solidity' }]
  },
  {
    name: 'AI TRADING BOT',
    site: 'https://algosus.vercel.app/',
    image: '/algosus.png',
    tech: [
      { name: 'Alpaca' },
      { name: 'API' },
      { name: 'Gemini' },
      { name: 'Google Cloud Platform', short: 'GCP' },
      { name: 'TypeScript' }
    ]
  },
  {
    name: 'MUSIC PORTFOLIO',
    site: 'https://music-profile-three.vercel.app/',
    image: '/music.png',
    tech: [{ name: 'Three.js' }, { name: 'GSAP' }, { name: 'TypeScript' }]
  },
  {
    name: 'POWOW',
    site: 'https://github.com/adj2424/video-chat-website',
    image: '/powow.png',
    tech: [
      { name: 'MongoDB' },
      { name: 'Express.js' },
      { name: 'React' },
      { name: 'Node.js' },
      { name: 'Amazon Web Services', short: 'AWS' }
    ]
  },
  {
    name: 'NYLA',
    site: 'https://nyla-thiccums.vercel.app/',
    image: '/nyla.png',
    tech: [{ name: 'React Three Fiber' }, { name: 'Tailwind CSS' }, { name: 'GSAP' }, { name: 'TypeScript' }]
  },
  {
    name: 'HEARTH & ELM',
    site: 'https://github.com/adj2424/template',
    image: '/restaurant.jpg',
    tech: [{ name: 'Next.js' }, { name: 'React' }, { name: 'Tailwind CSS' }, { name: 'TypeScript' }]
  }
];

/** The thin line between rows. */
const Rule = () => <div className="w-[91%] h-[2px] bg-current opacity-25" />;

const Item = ({ work, index, isMobile }: { work: Work; index: number; isMobile: boolean }) => {
  const container = useRef<HTMLDivElement>(null);
  const { loadPreview, setPreviewVisible } = useCursor();
  const { contextSafe } = useGSAP({ scope: container });

  const handleMouseEnter = contextSafe(() => {
    if (isMobile) return;
    gsap.to('.tech', { x: -(remToPixels(1) + 50), ease: 'power2.inOut', duration: 0.5 });
    loadPreview(work.image);
  });
  const handleMouseLeave = contextSafe(() => {
    gsap.to('.tech', { x: 0, ease: 'power2.inOut', duration: 0.5 });
  });

  return (
    <div
      ref={container}
      className={`grid ${
        isMobile ? 'grid-cols-[.5fr_3.5fr_1.5fr_0fr]' : 'grid-cols-[.5fr_3.5fr_2.5fr_0fr] hover:w-[85%]'
      } w-[91%] h-[160px] items-center transition-all duration-500`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="ml-[1.8vw] w-full text-md">{rowNumber(index)}</div>
      <ExternalLink
        href={work.site}
        style={{ marginLeft: 'clamp(30px, 3vw, 3vw)' }}
        className="text-xl leading-none z-[2]"
        onMouseEnter={() => setPreviewVisible(true)}
        onMouseLeave={() => setPreviewVisible(false)}
      >
        {work.name}
      </ExternalLink>
      <div
        className="tech flex flex-col h-[100%] justify-center mr-[2vw] leading-snug bg-dark text-right z-[1] text-sm"
      >
        {work.tech.map(({ name, short }) => (
          <div key={name}>{isMobile ? (short ?? name) : name}</div>
        ))}
      </div>
      <ExternalLink
        href={work.site}
        aria-label={`Open ${work.name}`}
        className="absolute flex justify-center items-center right-[6.5%] w-[6rem] h-[6rem] fill-accent"
      >
        <svg viewBox="0 0 32 32" aria-hidden>
          <polygon points="10 6 10 8 22.59 8 6 24.59 7.41 26 24 9.41 24 22 26 22 26 6 10 6" />
        </svg>
      </ExternalLink>
    </div>
  );
};

const MobileTitle = () => {
  const lenis = useLenis();
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!lenis) return;
      gsap
        .timeline({
          scrollTrigger: {
            trigger: container.current,
            start: 'top top',
            end: '100% top',
            pin: true,
            scrub: 1
          }
        })
        .to('.title', { fontSize: getFontSize('.text-2xl'), duration: 60 }, 20)
        .to({}, {}, 100);
    },
    { dependencies: [lenis], scope: container, revertOnUpdate: true }
  );

  return (
    <div id="works-mobile" ref={container} className="relative overflow-hidden">
      <div className="title relative flex w-screen h-screen justify-center items-center text-4xl">WORKS</div>
    </div>
  );
};

export const Works = () => {
  const isMobile = useIsMobile();

  return (
    <>
      {/* GSAP wraps the title in a pin spacer, so it gets its own parent for React to add siblings around. */}
      <div>{isMobile ? <MobileTitle /> : null}</div>
      <div id="works" className="flex flex-col items-center w-full text-light">
        <Rule />
        {works.map((work, i) => (
          <Fragment key={work.name}>
            <Item work={work} index={i} isMobile={isMobile} />
            <Rule />
          </Fragment>
        ))}
      </div>
    </>
  );
};
