import { useSyncExternalStore } from 'react';

const subscribe = (onChange: () => void) => {
  window.addEventListener('resize', onChange);
  return () => window.removeEventListener('resize', onChange);
};

/** Reads the attribute that device-script.ts keeps up to date. */
export const isMobileDevice = (): boolean => document.documentElement.dataset.device !== 'desktop';

/** `true` while hydrating, then the real answer. */
export const useIsMobile = (): boolean => useSyncExternalStore(subscribe, isMobileDevice, () => true);
