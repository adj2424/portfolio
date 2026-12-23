'use client';

import Lenis from 'lenis';
import { usePathname } from 'next/navigation';
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/gsap-setup';

const LenisContext = createContext<Lenis | null>(null);

/** Owns the only Lenis instance, keeps ScrollTrigger in step with it, and places the scroll on route changes. */
export const ScrollProvider = ({ children }: { children: React.ReactNode }) => {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();
  const shownPath = useRef(pathname);
  const positions = useRef(new Map<string, number>());
  const isHistoryNavigation = useRef(false);

  useEffect(() => {
    let instance: Lenis | null = null;
    let isDestroyed = false;

    const tick = (time: number) => instance?.raf(time * 1000); // Convert seconds to milliseconds

    const rememberPosition = ({ scroll }: Lenis) => {
      // After popstate the browser may already be moving the outgoing page, so stop recording.
      if (!isHistoryNavigation.current) positions.current.set(shownPath.current, scroll);
    };

    const handlePopState = () => {
      isHistoryNavigation.current = window.location.pathname !== shownPath.current;
    };

    const start = async () => {
      await document.fonts.ready;
      if (isDestroyed) return;

      instance = new Lenis({
        smoothWheel: true,
        lerp: 0.07,
        wheelMultiplier: 1,
        syncTouch: false
      });
      instance.on('scroll', ScrollTrigger.update);
      instance.on('scroll', rememberPosition);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(instance);
    };

    start();
    window.addEventListener('popstate', handlePopState);

    return () => {
      isDestroyed = true;
      window.removeEventListener('popstate', handlePopState);
      gsap.ticker.remove(tick);
      instance?.destroy();
    };
  }, []);

  // Children run their layout effects first, so the new page's pins exist by now and the page has its full height.
  useLayoutEffect(() => {
    if (shownPath.current === pathname) return;
    shownPath.current = pathname;
    const target = isHistoryNavigation.current ? (positions.current.get(pathname) ?? 0) : 0;
    isHistoryNavigation.current = false;

    ScrollTrigger.refresh();
    if (lenis) {
      lenis.resize();
      lenis.scrollTo(target, { immediate: true, force: true });
    } else {
      window.scrollTo(0, target);
    }
    ScrollTrigger.update();
  }, [pathname, lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
};

/** `null` until fonts have loaded and Lenis exists. */
export const useLenis = (): Lenis | null => useContext(LenisContext);
