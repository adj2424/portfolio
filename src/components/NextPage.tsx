'use client';

import { TransitionLink } from '@/components/TransitionLink';
import { useRoll } from '@/hooks/useRoll';

/** The large link that closes a detail page and leads to the next one. */
export const NextPage = ({ href, label }: { href: string; label: string }) => {
  const { rollIn, rollOut } = useRoll();
  const fontSize = `min(15rem, ${(140 / Math.max(6, label.length)).toFixed(2)}vw)`;

  return (
    <nav aria-label="Next page" className="w-[91%] mx-auto pt-[14rem] pb-[6rem]">
      <div className="text-md text-accent mb-[1rem]">NEXT</div>
      <TransitionLink
        href={href}
        style={{ fontSize }}
        className="block h-[1.1em] overflow-hidden whitespace-nowrap leading-[1.1] tracking-[-0.02em]"
        onMouseEnter={rollIn}
        onMouseLeave={rollOut}
      >
        <span data-roll className="flex flex-col">
          <span>{label}</span>
          <span aria-hidden className="bg-accent text-dark">
            {label}
          </span>
        </span>
      </TransitionLink>
    </nav>
  );
};
