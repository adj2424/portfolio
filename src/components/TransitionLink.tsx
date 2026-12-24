'use client';

import Link from 'next/link';
import { useCursor } from '@/providers/CursorProvider';
import { useNavigate } from '@/providers/TransitionProvider';

type TransitionLinkProps = Omit<React.ComponentProps<typeof Link>, 'href' | 'onNavigate'> & { href: string };

/** An internal link: scrolls within the current page, or opens another one behind the wipe. Modified clicks still open a new tab as usual. */
export const TransitionLink = ({ href, onMouseEnter, onMouseLeave, ...props }: TransitionLinkProps) => {
  const navigate = useNavigate();
  const { setHovering } = useCursor();

  return (
    <Link
      href={href}
      onNavigate={e => {
        e.preventDefault();
        navigate(href);
      }}
      onMouseEnter={e => {
        setHovering(true);
        onMouseEnter?.(e);
      }}
      onMouseLeave={e => {
        setHovering(false);
        onMouseLeave?.(e);
      }}
      {...props}
    />
  );
};
