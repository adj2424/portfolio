import type { Metadata } from 'next';
import Image from 'next/image';
import { Fragment } from 'react';
import { NextPage } from '@/components/NextPage';
import { PageTitle } from '@/components/PageTitle';
import { Reveal } from '@/components/Reveal';
import { Rule } from '@/components/Rule';
import { TransitionLink } from '@/components/TransitionLink';
import { rowNumber } from '@/utils';

export const metadata: Metadata = {
  title: 'Works',
  description: 'Projects by Alan Jiang: web3, AI, 3D and real-time web apps.'
};

const works = [
  {
    slug: 'nft-minter',
    name: 'NFT MINTER',
    image: { src: '/nft.png', width: 2249, height: 1499 },
    tech: ['Web3', 'Blockchain', 'Solidity'],
    summary: 'A minting dApp for the Silly Smiles collection on Polygon.'
  },
  {
    slug: 'ai-trading-bot',
    name: 'AI TRADING BOT',
    image: { src: '/algosus.png', width: 1388, height: 926 },
    tech: ['Alpaca', 'API', 'Gemini', 'Google Cloud Platform', 'TypeScript'],
    summary: 'A bot that asks Gemini for stock picks and paper trades them every week.'
  },
  {
    slug: 'music-portfolio',
    name: 'MUSIC PORTFOLIO',
    image: { src: '/music.png', width: 872, height: 582 },
    tech: ['Three.js', 'GSAP', 'TypeScript'],
    summary: 'A musician profile told as a 3D scene you scroll through.'
  },
  {
    slug: 'powow',
    name: 'POWOW',
    image: { src: '/powow.png', width: 1123, height: 764 },
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Amazon Web Services'],
    summary: 'Private rooms for chatting and video calls.'
  },
  {
    slug: 'nyla',
    name: 'NYLA',
    image: { src: '/nyla.png', width: 783, height: 522 },
    tech: ['React Three Fiber', 'Tailwind CSS', 'GSAP', 'TypeScript'],
    summary: 'A 3D gallery for the best cat.'
  }
];

const WorksPage = () => (
  <>
    <PageTitle title="WORKS" aside="2022 – 2024" />
    <div className="w-[91%] mx-auto">
      <Rule />
      {works.map((work, i) => (
        <Fragment key={work.slug}>
          <Reveal>
            <TransitionLink
              href={`/works/${work.slug}`}
              className="group grid grid-cols-[.5fr_3.5fr_2.5fr] items-center gap-x-[2rem] py-[3rem] mob:grid-cols-[4.5rem_1fr]"
            >
              <div className="text-md self-start pt-[0.75rem]">{rowNumber(i)}</div>
              <div className="transition-transform duration-500 group-hover:translate-x-[2rem] mob:group-hover:translate-x-0">
                <h2 className="text-xl leading-none">{work.name}</h2>
                <p className="mt-[1.5rem] max-w-[32rem] text-md leading-snug">{work.summary}</p>
                <p className="mt-[1.5rem] text-sm opacity-60">{work.tech.join(' / ')}</p>
              </div>
              <div className="overflow-hidden mob:col-span-2 mob:mt-[2.5rem]">
                <Image
                  {...work.image}
                  alt=""
                  preload={i === 0}
                  sizes="(max-width: 549px) 91vw, 35vw"
                  className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </TransitionLink>
          </Reveal>
          <Rule />
        </Fragment>
      ))}
    </div>
    <NextPage href="/technologies" label="TECHNOLOGIES" />
  </>
);

export default WorksPage;
