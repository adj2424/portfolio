'use client';

import { TransitionLink } from '@/components/TransitionLink';
import { useRoll } from '@/hooks/useRoll';

/** The large link that leads from the 404 page back to the home page. An underscore follows the label. */
export const NextPage = ({ href, label }: { href: string; label: string }) => {
  const { rollIn, rollOut } = useRoll();
  const fontSize = `min(15rem, ${(140 / Math.max(6, label.length + 1)).toFixed(2)}vw)`;

  return (
    <nav aria-label="Next page" className="w-[91%] mx-auto pt-[14rem] pb-[6rem]">
      <div className="text-md text-accent mb-[1rem]">NEXT</div>
      <TransitionLink
        href={href}
        style={{ fontSize, height: `calc(${fontSize} * 1.1)`, letterSpacing: `calc(${fontSize} * -0.02)` }}
        className="block overflow-hidden whitespace-nowrap leading-[1.1]"
        onMouseEnter={rollIn}
        onMouseLeave={rollOut}
      >
        <span data-roll className="flex flex-col">
          <span>
            {label}
            <span aria-hidden className="text-accent">
              _
            </span>
          </span>
          <span aria-hidden className="bg-accent text-dark">
            {label}_
          </span>
        </span>
      </TransitionLink>
    </nav>
  );
};
