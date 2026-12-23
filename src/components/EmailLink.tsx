'use client';

import { useRoll } from '@/hooks/useRoll';
import { useCursor } from '@/providers/CursorProvider';

/** The email address with the hover roll. This is the only place the address is written. */
export const EmailLink = ({ className = '' }: { className?: string }) => {
  const { rollIn, rollOut } = useRoll();
  const { setHovering } = useCursor();

  return (
    <div
      className={`h-[calc(1em*1.5)] overflow-hidden ${className}`}
      onMouseEnter={e => {
        rollIn(e);
        setHovering(true);
      }}
      onMouseLeave={e => {
        rollOut(e);
        setHovering(false);
      }}
    >
      <div data-roll className="flex flex-col">
        <a
          href="mailto:adj2424@gmail.com"
          target="_blank"
          aria-label="Send email to adj2424@gmail.com"
          rel="noopener noreferrer"
        >
          ADJ2424@GMAIL.COM
        </a>
        <a
          aria-hidden
          tabIndex={-1}
          href="mailto:adj2424@gmail.com"
          target="_blank"
          aria-label="Send email to adj2424@gmail.com"
          rel="noopener noreferrer"
        >
          ADJ2424@GMAIL.COM
        </a>
      </div>
    </div>
  );
};
