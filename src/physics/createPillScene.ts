import { Bodies, Composite, Engine, Mouse, MouseConstraint, Render, Runner } from 'matter-js';

const WALL_LENGTH = 10000;
const WALL_THICKNESS = 500;
const STAGGER_MS = 1000;

export interface Pill {
  url: string;
  /** For stars: how many tips the image has, with one pointing straight up. Collides as the polygon through them.
   *  Has to be even, because Matter.js draws the image off-centre on a lopsided shape. */
  tips?: number;
}

export interface PillScene {
  /** Drops pills in from above, one per second. */
  drop: (pills: Pill[]) => void;
  /** Adds pills straight away at the given height. */
  place: (pills: Pill[], y: number) => void;
  destroy: () => void;
}

// Matter.js attaches these to the canvas but has no call to remove them, and its types leave them out.
type MouseHandlers = Record<'mousemove' | 'mousedown' | 'mouseup' | 'mousewheel', EventListener>;

const removeMouseListeners = (canvas: HTMLCanvasElement, mouse: Mouse) => {
  const { mousemove, mousedown, mouseup, mousewheel } = mouse as Mouse & MouseHandlers;
  canvas.removeEventListener('mousemove', mousemove);
  canvas.removeEventListener('mousedown', mousedown);
  canvas.removeEventListener('mouseup', mouseup);
  canvas.removeEventListener('wheel', mousewheel);
  canvas.removeEventListener('touchmove', mousemove);
  canvas.removeEventListener('touchstart', mousedown);
  canvas.removeEventListener('touchend', mouseup);
};

const createWalls = (width: number, height: number) => {
  const wall = (x: number, y: number, w: number, h: number) =>
    Bodies.rectangle(x, y, w, h, { isStatic: true, render: { fillStyle: 'transparent' } });

  return [
    wall(width / 2, -WALL_THICKNESS / 2 - height, WALL_LENGTH, WALL_THICKNESS),
    wall(width / 2, height + WALL_THICKNESS / 2.02, WALL_LENGTH, WALL_THICKNESS),
    wall(-WALL_THICKNESS / 2.02, 0, WALL_THICKNESS, WALL_LENGTH),
    wall(width + WALL_THICKNESS / 2.02, 0, WALL_THICKNESS, WALL_LENGTH)
  ];
};

const createPill = ({ url, tips }: Pill, img: HTMLImageElement, x: number, y: number, scale: number) => {
  const width = img.width * scale;
  const height = img.height * scale;
  const options = {
    restitution: 0.95,
    angle: (Math.random() - 0.5) * Math.PI * 0.5,
    render: { sprite: { texture: url, xScale: scale, yScale: scale } }
  };

  if (tips) {
    // Bodies.polygon would put its corners between some stars' tips, so place them by hand.
    const corners = Array.from({ length: tips }, (_, i) => {
      const angle = (i / tips) * Math.PI * 2 - Math.PI / 2;
      return { x: (Math.cos(angle) * width) / 2, y: (Math.sin(angle) * height) / 2 };
    });
    return Bodies.fromVertices(x, y, [corners], options);
  }

  return Bodies.rectangle(x, y, width, height, { ...options, chamfer: { radius: (height / 2) * 0.9 } });
};

/** A box of draggable pills drawn on the canvas. Runs until destroy() is called. */
export const createPillScene = (
  canvas: HTMLCanvasElement,
  { width, height }: { width: number; height: number }
): PillScene => {
  const scale = 0.000223214 * window.innerWidth + 0.4215;
  const pending = new AbortController();
  const timers: number[] = [];

  const engine = Engine.create();
  engine.timing.timeScale = 1.5;
  const render = Render.create({
    canvas,
    engine,
    options: { width, height, background: 'transparent', wireframes: false }
  });
  const runner = Runner.create();
  const mouse = Mouse.create(canvas);
  const mouseConstraint = MouseConstraint.create(engine, {
    mouse,
    constraint: { stiffness: 0.2, render: { visible: false } }
  });

  const add = async (pill: Pill, y: number) => {
    const img = new Image();
    img.src = pill.url;
    try {
      await img.decode();
    } catch {
      return;
    }
    if (pending.signal.aborted) return;
    Composite.add(engine.world, createPill(pill, img, Math.random() * width, y, scale));
  };

  Composite.add(engine.world, [...createWalls(width, height), mouseConstraint]);
  Render.run(render);
  Runner.run(runner, engine);

  return {
    drop: pills => pills.forEach((pill, i) => timers.push(window.setTimeout(() => add(pill, -200), i * STAGGER_MS))),
    place: (pills, y) => pills.forEach(pill => add(pill, y)),
    destroy: () => {
      pending.abort();
      timers.forEach(clearTimeout);
      Runner.stop(runner);
      Render.stop(render);
      removeMouseListeners(canvas, mouse);
      Composite.clear(engine.world, false);
      Engine.clear(engine);
    }
  };
};
