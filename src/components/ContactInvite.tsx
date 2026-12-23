'use client';

import { useRef, useState } from 'react';
import { EmailLink } from '@/components/EmailLink';
import { gsap, useGSAP } from '@/gsap-setup';
import { useCursor } from '@/providers/CursorProvider';
import { prefersReducedMotion } from '@/utils';

/** The question that turns into an invitation, with the email address and a copy button under it. */
export const ContactInvite = () => {
  const container = useRef<HTMLDivElement>(null);
  const [isInviting, setIsInviting] = useState(false);
  const [copyLabel, setCopyLabel] = useState('COPY EMAIL');
  const { setHovering } = useCursor();

  useGSAP(
    () => {
      const value = isInviting ? 'LETS GET IN TOUCH' : 'INTERESTED?';
      gsap.to('.question', { duration: prefersReducedMotion() ? 0 : 0.6, text: { value } });
    },
    { dependencies: [isInviting], scope: container }
  );

  const copyEmail = async () => {
    const link = container.current?.querySelector<HTMLAnchorElement>('a[href^="mailto:"]');
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link.href.replace('mailto:', ''));
      setCopyLabel('COPIED');
    } catch {
      setCopyLabel('COPY FAILED');
    }
    setTimeout(() => setCopyLabel('COPY EMAIL'), 2000);
  };

  return (
    <div ref={container} className="flex min-h-[80svh] w-[91%] mx-auto flex-col items-center justify-center text-center">
      <h1
        aria-label="Interested? Lets get in touch"
        className="question flex min-h-[2em] items-center text-[min(14rem,14vw)] leading-none tracking-[-0.02em]"
        onMouseEnter={() => setIsInviting(true)}
        onMouseLeave={() => setIsInviting(false)}
        onClick={() => setIsInviting(true)}
      >
        INTERESTED?
      </h1>
      <EmailLink className="mt-[3rem] text-[min(5rem,7.5vw)]" />
      <button
        type="button"
        aria-live="polite"
        className="mt-[2rem] rounded-full border-[2px] border-accent px-[2.5rem] py-[1rem] text-md text-accent transition-colors duration-500 hover:bg-accent hover:text-light"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onClick={copyEmail}
      >
        {copyLabel}
      </button>
    </div>
  );
};
