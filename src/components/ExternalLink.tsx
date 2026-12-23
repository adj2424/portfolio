'use client';

import { useCursor } from '@/providers/CursorProvider';

/** A link that opens in a new tab and grows the cursor on hover. */
export const ExternalLink = ({ onMouseEnter, onMouseLeave, ...props }: React.ComponentProps<'a'>) => {
  const { setHovering } = useCursor();

  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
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
