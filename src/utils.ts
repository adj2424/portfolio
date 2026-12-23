export const getFontSize = (selector: string): number => {
  const element = document.querySelector(selector) as HTMLElement | null;
  if (!element) return 0;
  const size = parseFloat(getComputedStyle(element).fontSize);
  return size;
};

export const remToPixels = (rem: number): number => {
  const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
  return rem * rootFontSize;
};

export const prefersReducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Two-digit row number in the site's style, e.g. `01/`. */
export const rowNumber = (index: number): string => `${String(index + 1).padStart(2, '0')}/`;

/** `ai-trading-bot` becomes `AI TRADING BOT`. */
export const slugToTitle = (slug: string): string => slug.replaceAll('-', ' ').toUpperCase();

export const getAge = (): number => {
  const birthDate = new Date(2000, 10, 24);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const hasBirthdayPassed =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());
  if (!hasBirthdayPassed) age--;
  return age;
};

