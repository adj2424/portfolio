import { getAge } from '@/utils';

const png = (name: string) => `/pills/${name}.png`;

/** Draws a pill to match the PNG ones, for text that changes over time. */
const drawPill = (text: string): string => {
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
  return canvas.toDataURL();
};

export const startingPills = [png('orange/about'), png('orange/dragMe')];

/** Pills dropped as the home About section scrolls. `at` is the timeline position, roughly a scroll percentage. */
export const getScrollDrops = (): { at: number; pills: string[] }[] => [
  { at: 3, pills: [png('hello'), png('keepScrolling'), png('circle')] },
  { at: 16, pills: [png('alanJiang'), png('swe'), drawPill(`${getAge()} Y/O`)] },
  { at: 21, pills: [png('virginiaTech'), png('circle'), png('yoe')] },
  { at: 28, pills: [png('backEnd'), png('circle'), png('frontEnd')] },
  { at: 33, pills: [png('circle'), png('cloud'), png('solutionsArchitect')] },
  { at: 38, pills: [png('freshIdeas'), png('passionate'), png('circle')] },
  { at: 41, pills: [png('memorableExperiences'), png('developer')] }
];

/** Pills for the bottom of the About page. */
export const getAboutPagePills = (): string[] => [
  png('orange/dragMe'),
  png('fullstack'),
  png('frontEnd'),
  png('backEnd'),
  png('cloud'),
  png('circle'),
  drawPill(`${getAge()} Y/O`),
  png('virginiaTech'),
  png('passionate')
];
