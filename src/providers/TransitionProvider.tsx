'use client';

import { usePathname, useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useLayoutEffect, useRef } from 'react';
import { gsap } from '@/gsap-setup';
import { useCursor } from '@/providers/CursorProvider';
import { getSectionScroll, useLenis } from '@/providers/ScrollProvider';
import { prefersReducedMotion, slugToTitle } from '@/utils';

const NavigateContext = createContext<((href: string) => void) | null>(null);

const getLabel = (href: string): string => slugToTitle(href.split(/[/#]/).at(-1) || 'alan-jiang');

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** The wipe: a panel that rises over the old page, waits for the new one, then leaves upwards like the loader. */
export const TransitionProvider = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const lenis = useLenis();
  const pathname = usePathname();
  const { reset: resetCursor } = useCursor();
  const shownPath = useRef(pathname);
  const isCovering = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const labelTextRef = useRef<HTMLSpanElement>(null);
  const underscoreRef = useRef<HTMLSpanElement>(null);
  const wipe = useRef<gsap.core.Timeline>(null);

  const navigate = useCallback(
    (href: string) => {
      if (isCovering.current) return;
      const [path, section] = href.split('#');
      if (path === shownPath.current) {
        const target = section ? getSectionScroll(section) : 0;
        if (!lenis || target === undefined) return;
        lenis.scrollTo(target, {
          duration: 4 * Math.sqrt(Math.abs(target - lenis.scroll) / lenis.limit),
          easing: easeInOutCubic,
          immediate: prefersReducedMotion()
        });
        return;
      }
      if (prefersReducedMotion()) {
        router.push(href, { scroll: false });
        return;
      }
      isCovering.current = true;
      const label = getLabel(href);
      labelTextRef.current!.textContent = label;
      // Only the name has the underscore, not section titles.
      underscoreRef.current!.hidden = label !== getLabel('/');
      wipe.current?.kill();
      wipe.current = gsap
        .timeline({ onComplete: () => router.push(href, { scroll: false }) })
        .fromTo(
          panelRef.current,
          { autoAlpha: 1, yPercent: 103 },
          { yPercent: 0, duration: 0.6, ease: 'power3.inOut' }
        )
        .fromTo(labelRef.current, { yPercent: 100 }, { yPercent: 0, duration: 0.4, ease: 'power3.out' }, 0.35);
    },
    [router, lenis]
  );

  useLayoutEffect(() => {
    if (shownPath.current === pathname) return;
    shownPath.current = pathname;
    resetCursor();
    if (!isCovering.current) return;
    isCovering.current = false;
    // Back or Forward can land here while the panel is still rising. Its pending push must not fire.
    wipe.current?.kill();
    wipe.current = gsap
      .timeline()
      .to(panelRef.current, { yPercent: -103, duration: 0.7, ease: 'power3.inOut' }, 0.1)
      .set(panelRef.current, { autoAlpha: 0 });
  }, [pathname, resetCursor]);

  return (
    <NavigateContext.Provider value={navigate}>
      {children}
      <div
        ref={panelRef}
        aria-hidden
        className="invisible fixed inset-0 z-[4] overflow-hidden border-y-[1rem] border-accent bg-white text-black"
      >
        <div className="absolute bottom-0 left-[1rem] overflow-hidden">
          <div ref={labelRef} className="text-[clamp(3rem,9vw,8rem)] leading-tight">
            <span ref={labelTextRef} />
            <span ref={underscoreRef} className="text-accent">
              _
            </span>
          </div>
        </div>
      </div>
    </NavigateContext.Provider>
  );
};

/** Scrolls to a section such as `/#about` when its page is showing. Otherwise opens the page behind the wipe. */
export const useNavigate = (): ((href: string) => void) => {
  const navigate = useContext(NavigateContext);
  if (!navigate) throw new Error('useNavigate must be used within a TransitionProvider');
  return navigate;
};
