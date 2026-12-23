import type { Metadata } from 'next';
import Image from 'next/image';
import { Fragment } from 'react';
import { NextPage } from '@/components/NextPage';
import { PageTitle } from '@/components/PageTitle';
import { PillPit } from '@/components/PillPit';
import { Reveal } from '@/components/Reveal';
import { Rule } from '@/components/Rule';
import { Age } from '@/hooks/today';
import { rowNumber } from '@/utils';
import portrait from '../../../public/pfp.jpg';

export const metadata: Metadata = {
  title: 'About',
  description: 'Who Alan Jiang is, where he has worked, and what he does.'
};

const bio = [
  <>
    {"I'M ALAN JIANG, A "}
    <Age />
    {
      ' YEAR OLD FULL STACK DEVELOPER WHO GRADUATED FROM VIRGINIA TECH. I LOVE SOLVING PROBLEMS AND BUILDING NEW THINGS.'
    }
  </>,
  'FROM CREATING DYNAMIC WEB EXPERIENCES TO DEVELOPING CLOUD NATIVE MICROSERVICES, I AIM TO PROVIDE MY SERVICES TO ANY DISCIPLINE.',
  'I HAVE EXPANDED MY TECHNICAL EXPERTISE WITH MY YEARS OF EXPERIENCE WORKING WITH SAS, PERATON, CAPTECH, LPL FINANCIAL, CAPITAL ONE, AND MORE.'
];

interface Experience {
  company: string;
  /** Optional. Shown as soon as they are filled in. */
  role?: string;
  period?: string;
}

const experience: Experience[] = [
  { company: 'SAS' },
  { company: 'PERATON' },
  { company: 'CAPTECH' },
  { company: 'LPL FINANCIAL' },
  { company: 'CAPITAL ONE' }
];

const skills = [
  {
    title: 'FRONT END',
    list: 'REACT, ANGULAR, TAILWIND CSS, JAVASCRIPT, TYPESCRIPT, NEXT.JS, THREE.JS, REACT THREE FIBER, GSAP'
  },
  {
    title: 'BACK END',
    list: 'EXPRESS.JS, PYTHON, JAVA, GO, NOSQL'
  },
  {
    title: 'WEB3',
    list: 'SOLIDITY, HARDHAT'
  },
  {
    title: 'CLOUD & TOOLING',
    list: 'AMAZON WEB SERVICES, GOOGLE CLOUD PLATFORM, TERRAFORM, DOCKER, GIT'
  }
];

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-md text-accent mb-[2rem]">{children}</h2>
);

const AboutPage = () => (
  <>
    <PageTitle title="ABOUT" aside="SOFTWARE ENGINEER" />

    <div className="w-[91%] mx-auto grid grid-cols-[2fr_3fr] items-start gap-[6rem] mob:grid-cols-1">
      <Image src={portrait} alt="Alan Jiang" sizes="(max-width: 549px) 91vw, 36vw" preload className="w-full" />
      <div className="flex flex-col gap-[5rem]">
        {bio.map((statement, i) => (
          <Reveal key={i} className="grid grid-cols-[5rem_1fr] gap-[1rem] mob:grid-cols-[4.5rem_1fr]">
            <div className="text-md pt-[0.5rem]">{rowNumber(i)}</div>
            <p className="text-lg leading-tight">{statement}</p>
          </Reveal>
        ))}
      </div>
    </div>

    <section className="w-[91%] mx-auto mt-[14rem]">
      <SectionLabel>EXPERIENCE</SectionLabel>
      <Rule />
      {experience.map(({ company, role, period }, i) => (
        <Fragment key={company}>
          <Reveal className="grid grid-cols-[.5fr_3.5fr_2.5fr] items-center py-[3rem] mob:grid-cols-[4.5rem_1fr]">
            <div className="text-md">{rowNumber(i)}</div>
            <div className="text-xl leading-none">{company}</div>
            {role || period ? (
              <div className="text-right text-md mob:col-start-2 mob:mt-[1rem] mob:text-left">
                <div>{role}</div>
                <div>{period}</div>
              </div>
            ) : null}
          </Reveal>
          <Rule />
        </Fragment>
      ))}
    </section>

    <section className="w-[91%] mx-auto mt-[14rem]">
      <SectionLabel>EDUCATION</SectionLabel>
      <Rule />
      <Reveal className="py-[3rem] text-xl leading-none">VIRGINIA TECH</Reveal>
      <Rule />
    </section>

    <section className="w-[91%] mx-auto mt-[14rem]">
      <SectionLabel>WHAT I DO</SectionLabel>
      <div className="grid grid-cols-2 gap-x-[6rem] gap-y-[5rem] mob:grid-cols-1">
        {skills.map(({ title, list }) => (
          <Reveal key={title}>
            <h3 className="text-lg leading-tight mb-[1rem]">{title}</h3>
            <p className="text-md">{list}</p>
          </Reveal>
        ))}
      </div>
    </section>

    <NextPage href="/works" label="WORKS" />
    <PillPit />
  </>
);

export default AboutPage;
