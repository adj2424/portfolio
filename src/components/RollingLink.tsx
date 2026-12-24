'use client';

import { ExternalLink } from '@/components/ExternalLink';
import { TransitionLink } from '@/components/TransitionLink';
import { useRoll } from '@/hooks/useRoll';

interface RollingLinkProps {
  href: string;
  label: string;
  className?: string;
}

/** A link whose label rolls over to a copy of itself on hover. Paths stay in the site, full URLs open a new tab. */
export const RollingLink = ({ href, label, className = '' }: RollingLinkProps) => {
  const { rollIn, rollOut } = useRoll();
  const Anchor = href.startsWith('/') ? TransitionLink : ExternalLink;

  return (
    <Anchor
      href={href}
      // The padding makes a finger-sized target on phones, and the margin cancels it out of the layout.
      className={`block mob:-my-[9px] mob:py-[9px] ${className}`}
      onMouseEnter={rollIn}
      onMouseLeave={rollOut}
    >
      <span className="block h-[calc(1em*1.5)] overflow-hidden">
        <span data-roll className="flex flex-col">
          <span>{label}</span>
          <span aria-hidden>{label}</span>
        </span>
      </span>
    </Anchor>
  );
};
