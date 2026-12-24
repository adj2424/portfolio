'use client';

import { ExternalLink } from '@/components/ExternalLink';
import { TransitionLink } from '@/components/TransitionLink';
import { useRoll } from '@/hooks/useRoll';

interface RollingLinkProps {
  href: string;
  label: React.ReactNode;
  className?: string;
  /** Rolls the label together with the other rows of this `data-roll-group`, which show the red copy in its place. */
  rollGroup?: string;
}

/** A `text-md` link whose label rolls over to a red copy of itself on hover. Paths stay in the site, full URLs open a new tab. */
export const RollingLink = ({ href, label, className = '', rollGroup }: RollingLinkProps) => {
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
      <span className="block h-[calc(var(--text-md)*1.5)] overflow-hidden">
        <span data-roll data-roll-group={rollGroup} className="flex flex-col">
          <span>{label}</span>
          <span aria-hidden className={rollGroup ? 'invisible' : 'text-accent'}>
            {label}
          </span>
        </span>
      </span>
    </Anchor>
  );
};
