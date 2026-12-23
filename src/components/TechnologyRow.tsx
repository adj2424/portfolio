'use client';

import { useRoll } from '@/hooks/useRoll';

/** A skill, with an optional shorter name for phones, that rolls over to an orange bar on hover. */
export const TechnologyRow = ({ name, short = name }: { name: string; short?: string }) => {
  const { rollIn, rollOut } = useRoll();
  const label = (
    <>
      <span className="mob:hidden">{name}</span>
      <span className="desk:hidden">{short}</span>
    </>
  );

  return (
    <div
      className="h-[calc(1em)] w-full text-xl leading-none overflow-hidden"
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
};
