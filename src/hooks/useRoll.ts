import { gsap, useGSAP } from '@/gsap-setup';

const getRows = (e: React.MouseEvent<HTMLElement>) => {
  const rows = e.currentTarget.querySelector<HTMLElement>('[data-roll]');
  const group = rows?.dataset.rollGroup;
  return group ? document.querySelectorAll(`[data-roll-group="${group}"]`) : rows;
};

/**
 * The hover roll. Put both handlers on any element, and `data-roll` on the two-row element inside it that should
 * slide up by one row. The parent of the two rows has to be one row tall and clip. Rows that also share a
 * `data-roll-group` name roll together wherever they are on the page.
 */
export const useRoll = () => {
  const { contextSafe } = useGSAP();

  const rollIn = contextSafe((e: React.MouseEvent<HTMLElement>) => {
    gsap.to(getRows(e), { yPercent: -50, ease: 'power3.inOut', duration: 0.6 });
  });
  const rollOut = contextSafe((e: React.MouseEvent<HTMLElement>) => {
    gsap.to(getRows(e), { yPercent: 0, ease: 'power3.inOut', duration: 0.6 });
  });

  return { rollIn, rollOut };
};
