import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { NextPage } from '@/components/NextPage';
import { PageTitle } from '@/components/PageTitle';
import { Reveal } from '@/components/Reveal';
import { RollingLink } from '@/components/RollingLink';
import { Rule } from '@/components/Rule';
import { rowNumber } from '@/utils';

interface Work {
  slug: string;
  name: string;
  image: { src: string; width: number; height: number };
  stack: string[];
  started: number;
  live?: string;
  code: string;
  /** Description for search engines and link previews. */
  summary: string;
  overview: string[];
  howItWorks: { title: string; body: string }[];
}

const works: Work[] = [
  {
    slug: 'nft-minter',
    name: 'NFT MINTER',
    image: { src: '/nft.png', width: 2249, height: 1499 },
    stack: [
      'Web3',
      'Blockchain',
      'Solidity',
      'Hardhat',
      'OpenZeppelin',
      'Ethers.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'IPFS',
      'Pinata'
    ],
    started: 2023,
    live: 'https://nft-minter-polygon.vercel.app/',
    code: 'https://github.com/adj2424/nft-minter',
    summary: 'A minting dApp for the Silly Smiles collection on Polygon.',
    overview: [
      'NFT Minter is the home of Silly Smiles, a collection minted through an ERC-721 smart contract on the Polygon Amoy testnet.',
      'It started with curiosity about how dApps are put together, and became a way to learn web3 from the contract up to the wallet prompt.'
    ],
    howItWorks: [
      {
        title: 'THE CONTRACT',
        body: 'Written in Solidity on top of OpenZeppelin and managed with Hardhat. It takes payment, issues the token, and refuses to mint the same piece twice.'
      },
      {
        title: 'THE ART',
        body: 'Layers were designed in Figma and combined into finished pieces with the HashLips art engine. Images and metadata are pinned to IPFS through Pinata.'
      },
      {
        title: 'THE DAPP',
        body: 'A React front end connects a wallet, talks to the contract, and shows the pieces that have been minted so far.'
      }
    ]
  },
  {
    slug: 'ai-trading-bot',
    name: 'AI TRADING BOT',
    image: { src: '/algosus.png', width: 1388, height: 926 },
    stack: [
      'Alpaca',
      'API',
      'Gemini',
      'Google Cloud Platform',
      'TypeScript',
      'Firebase Functions',
      'Realtime Database',
      'React',
      'D3',
      'Material UI'
    ],
    started: 2023,
    live: 'https://algosus.vercel.app/',
    code: 'https://github.com/adj2424/algosus',
    summary: 'A bot that asks Gemini for stock picks and paper trades them every week.',
    overview: [
      'Algosus is an educational trading bot. Every week it asks Gemini for five stocks, buys them with paper money through Alpaca, and sells everything before the weekend.',
      'A dashboard charts how the account is doing, for better or worse.'
    ],
    howItWorks: [
      {
        title: 'MONDAY, 10:00 AM',
        body: 'A scheduled cloud function asks Gemini for five tickers, checks that the answer really contains ticker symbols, then splits 80% of the account across them.'
      },
      {
        title: 'FRIDAY, 3:50 PM',
        body: 'A second function closes every position ten minutes before the market does.'
      },
      {
        title: 'THE DASHBOARD',
        body: 'After each run the account is saved to Firebase. A React front end draws its history with D3 and lists the current positions.'
      }
    ]
  },
  {
    slug: 'music-portfolio',
    name: 'MUSIC PORTFOLIO',
    image: { src: '/music.png', width: 872, height: 582 },
    stack: ['Three.js', 'GSAP', 'TypeScript', 'GLSL', 'Vite'],
    started: 2022,
    live: 'https://music-profile-three.vercel.app/',
    code: 'https://github.com/adj2424/music-profile',
    summary: 'A musician profile told as a 3D scene you scroll through.',
    overview: [
      'A portfolio for the musician side of me. A trumpet, a treble clef and a cloud of music notes share one 3D scene, and scrolling moves you through it.'
    ],
    howItWorks: [
      {
        title: 'ONE SCENE',
        body: 'Everything lives in a single Three.js world. GSAP moves the camera and the objects from chapter to chapter as you scroll.'
      },
      {
        title: 'BENT TEXT',
        body: 'The scroll prompt is wrapped into a ring by a small vertex shader written in GLSL.'
      },
      {
        title: 'DEPTH',
        body: 'The camera drifts with the cursor, which gives the scene parallax even when you are standing still.'
      }
    ]
  },
  {
    slug: 'powow',
    name: 'POWOW',
    image: { src: '/powow.png', width: 1123, height: 764 },
    stack: [
      'MongoDB',
      'Express.js',
      'React',
      'Node.js',
      'Amazon Web Services',
      'Socket.IO',
      'Agora',
      'Material UI',
      'Docker'
    ],
    started: 2023,
    code: 'https://github.com/adj2424/video-chat-website',
    summary: 'Private rooms for chatting and video calls.',
    overview: [
      'POWOW lets you open a private room, share its ID, and talk with whoever joins, by text or by video.',
      'The interface is deliberately minimal, so the conversation stays the main thing on screen.'
    ],
    howItWorks: [
      {
        title: 'ROOMS',
        body: 'Each room has its own ID and is stored in MongoDB along with its messages, behind an Express API.'
      },
      {
        title: 'CHAT',
        body: 'Messages travel over Socket.IO, so everyone in the room sees them as they are sent.'
      },
      {
        title: 'VIDEO',
        body: 'Video runs on Agora. The server signs a short-lived token for each caller, so the signing key never reaches the browser.'
      }
    ]
  },
  {
    slug: 'nyla',
    name: 'NYLA',
    image: { src: '/nyla.png', width: 783, height: 522 },
    stack: ['React Three Fiber', 'Tailwind CSS', 'GSAP', 'TypeScript', 'Three.js', 'Spline', 'GLSL', 'Drei'],
    started: 2024,
    live: 'https://nyla-thiccums.vercel.app/',
    code: 'https://github.com/adj2424/nyla-thiccums',
    summary: 'A 3D gallery for the best cat.',
    overview: [
      'Nyla Thiccums is a tabby cat adopted from an animal shelter in 2022, and a dedicated napper. This site is a gallery in her honor.'
    ],
    howItWorks: [
      {
        title: 'THE ENTRANCE',
        body: 'A scene built in Spline greets you before the gallery opens.'
      },
      {
        title: 'THE GALLERY',
        body: 'Her photos float past in a React Three Fiber scene that moves as you scroll.'
      },
      {
        title: 'THE RIPPLE',
        body: 'A GLSL shader bends each photo in a gentle diagonal wave.'
      }
    ]
  }
];

const getWork = (slug: string) => works.find(work => work.slug === slug);

export const dynamicParams = false;

export const generateStaticParams = () => works.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }: PageProps<'/works/[slug]'>): Promise<Metadata> => {
  const work = getWork((await params).slug);
  if (!work) return {};
  return { title: work.name, description: work.summary, openGraph: { images: work.image.src } };
};

const WorkPage = async ({ params }: PageProps<'/works/[slug]'>) => {
  const work = getWork((await params).slug);
  if (!work) notFound();

  const index = works.indexOf(work);
  const nextWork = works[(index + 1) % works.length];

  return (
    <>
      <PageTitle title={work.name} aside={`${rowNumber(index)} STARTED ${work.started}`} />

      <div className="w-[91%] mx-auto">
        {/* Never drawn wider than the file, because some of the screenshots are small. */}
        <Image
          {...work.image}
          alt={`Screenshot of ${work.name}`}
          sizes="(max-width: 549px) 91vw, 65vw"
          preload
          style={{ maxWidth: `min(65rem, ${work.image.width}px)` }}
          className="w-full"
        />

        <div className="mt-[6rem] grid grid-cols-[3fr_2fr] gap-[6rem] mob:grid-cols-1">
          <Reveal className="flex flex-col gap-[2rem] text-lg leading-tight">
            {work.overview.map(paragraph => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
          <Reveal className="text-md">
            <h2 className="text-accent mb-[1rem]">STACK</h2>
            <p className="leading-relaxed">{work.stack.join(' / ')}</p>
            <h2 className="text-accent mt-[3rem] mb-[1rem]">LINKS</h2>
            <div className="flex gap-[3rem] mob:text-lg">
              {work.live ? <RollingLink href={work.live} label="LIVE SITE" /> : null}
              <RollingLink href={work.code} label="CODE" />
            </div>
          </Reveal>
        </div>

        <section className="mt-[12rem]">
          <h2 className="text-md text-accent mb-[2rem]">HOW IT WORKS</h2>
          <Rule />
          {work.howItWorks.map(({ title, body }, i) => (
            <div key={title}>
              <Reveal className="grid grid-cols-[.5fr_2.5fr_3.5fr] gap-x-[2rem] py-[3rem] mob:grid-cols-[4.5rem_1fr]">
                <div className="text-md pt-[0.5rem]">{rowNumber(i)}</div>
                <h3 className="text-lg leading-tight">{title}</h3>
                <p className="text-md leading-relaxed mob:col-start-2 mob:mt-[1.5rem]">{body}</p>
              </Reveal>
              <Rule />
            </div>
          ))}
        </section>
      </div>

      <NextPage href={`/works/${nextWork.slug}`} label={nextWork.name} />
    </>
  );
};

export default WorkPage;
