import type { Pill } from '@/physics/createPillScene';
import { getAge } from '@/utils';

const png = (name: string): Pill => ({ url: `/pills/${name}.png` });

/** Small shapes that fall between the pills. `asterisk` is the star from the hero marquee and the rest are variations on it. */
const star = (name: string, tips: number): Pill => ({ url: `/pills/stars/${name}.svg`, tips });

/** Draws a pill to match the PNG ones, for text that changes over time. */
const drawPill = (text: string): Pill => {
  const HEIGHT = 78;
  const PADDING = 37;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;
  const wrapper = document.querySelector('.font-inter') ?? document.body;
  const font = `400 48px ${getComputedStyle(wrapper).fontFamily}`;
  ctx.font = font;
  canvas.width = Math.ceil(ctx.measureText(text).width) + PADDING * 2;
  canvas.height = HEIGHT;

  // Resizing the canvas resets its context, so the font has to be set again.
  ctx.font = font;
  ctx.fillStyle = '#0a0908';
  ctx.strokeStyle = '#f8f8ff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(1, 1, canvas.width - 2, HEIGHT - 2, HEIGHT / 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#f8f8ff';
  ctx.fillText(text, PADDING, 56);
  return { url: canvas.toDataURL() };
};

export const startingPills = [png('orange/about'), png('orange/dragMe')];

/** Pills dropped as the home About section scrolls. `at` is the timeline position, roughly a scroll percentage. */
export const getScrollDrops = (): { at: number; pills: Pill[] }[] => [
  { at: 3, pills: [png('hello'), png('keepScrolling'), star('asterisk', 8)] },
  { at: 16, pills: [png('alanJiang'), png('swe'), drawPill(`${getAge()} Y/O`)] },
  { at: 21, pills: [png('virginiaTech'), star('spikyBall', 12), png('yoe')] },
  { at: 28, pills: [png('backEnd'), star('sparkle', 4), png('frontEnd')] },
  { at: 33, pills: [star('square', 4), png('cloud'), png('solutionsArchitect')] },
  { at: 38, pills: [png('freshIdeas'), png('passionate'), star('cross', 8)] },
  { at: 41, pills: [png('memorableExperiences'), png('developer')] }
];
