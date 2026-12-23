import type { Metadata } from 'next';
import { NextPage } from '@/components/NextPage';
import { PageTitle } from '@/components/PageTitle';
import { Reveal } from '@/components/Reveal';
import { RollingLink } from '@/components/RollingLink';
import { Rule } from '@/components/Rule';
import { TechnologyRow } from '@/components/TechnologyRow';
import { slugToTitle } from '@/utils';

export const metadata: Metadata = {
  title: 'Technologies',
  description: 'The languages, frameworks and platforms Alan Jiang works with, and where he has used them.'
};

interface Technology {
  name: string;
  /** Replaces `name` on mobile. */
  short?: string;
  /** Slugs of the works that use it. */
  usedIn?: string[];
}

const disciplines: { title: string; technologies: Technology[] }[] = [
  {
    title: 'FRONT END',
    technologies: [
      { name: 'REACT', usedIn: ['nft-minter', 'ai-trading-bot', 'powow', 'nyla'] },
      { name: 'ANGULAR' },
      { name: 'TAILWIND CSS', usedIn: ['nft-minter', 'nyla'] },
      { name: 'JAVASCRIPT', usedIn: ['powow'] },
      { name: 'TYPESCRIPT', usedIn: ['nft-minter', 'ai-trading-bot', 'music-portfolio', 'nyla'] },
      { name: 'NEXT.JS' },
      { name: 'THREE.JS', usedIn: ['music-portfolio', 'nyla'] },
      { name: 'REACT THREE FIBER', usedIn: ['nyla'] },
      { name: 'GSAP', usedIn: ['music-portfolio', 'nyla'] }
    ]
  },
  {
    title: 'BACK END',
    technologies: [
      { name: 'EXPRESS.JS', usedIn: ['powow'] },
      { name: 'PYTHON' },
      { name: 'JAVA' },
      { name: 'GO' },
      { name: 'NOSQL', usedIn: ['ai-trading-bot', 'powow'] }
    ]
  },
  {
    title: 'WEB3',
    technologies: [
      { name: 'SOLIDITY', usedIn: ['nft-minter'] },
      { name: 'HARDHAT', usedIn: ['nft-minter'] }
    ]
  },
  {
    title: 'CLOUD & TOOLING',
    technologies: [
      { name: 'AMAZON WEB SERVICES', short: 'AWS', usedIn: ['powow'] },
      { name: 'GOOGLE CLOUD PLATFORM', short: 'GCP', usedIn: ['ai-trading-bot'] },
      { name: 'TERRAFORM' },
      { name: 'DOCKER', usedIn: ['powow'] },
      { name: 'GIT' }
    ]
  }
];

const TechnologiesPage = () => (
  <>
    <PageTitle title="TECHNOLOGIES" aside="21 SKILLS" />
    {disciplines.map(({ title, technologies }) => (
      <section key={title} className="mb-[12rem]">
        <h2 className="w-[91%] mx-auto text-md text-accent mb-[2rem]">{title}</h2>
        {technologies.map(({ name, short, usedIn }) => (
          <Reveal key={name}>
            <div className="w-[91%] mx-auto">
              <Rule />
            </div>
            <div className="py-[1.5rem]">
              <TechnologyRow name={name} short={short} />
              {usedIn ? (
                <div className="w-[91%] mx-auto mt-[1rem] flex flex-wrap justify-center gap-x-[2rem] mob:gap-y-[1.5rem] text-md">
                  <span className="leading-normal text-accent">USED IN</span>
                  {usedIn.map(slug => (
                    <RollingLink key={slug} href={`/works/${slug}`} label={slugToTitle(slug)} />
                  ))}
                </div>
              ) : null}
            </div>
          </Reveal>
        ))}
      </section>
    ))}
    <NextPage href="/contact" label="CONTACT" />
  </>
);

export default TechnologiesPage;
