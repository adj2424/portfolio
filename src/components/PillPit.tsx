'use client';

import { useRef } from 'react';
import { ScrollTrigger, useGSAP } from '@/gsap-setup';
import { useIsMobile } from '@/hooks/device';

const Pit = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useGSAP(
    () => {
      const canvas = canvasRef.current!;
      let destroy: (() => void) | undefined;
      let isUnmounted = false;

      const start = async () => {
        const [{ createPillScene }, { getAboutPagePills }] = await Promise.all([
          import('@/physics/createPillScene'),
          import('@/physics/pills')
        ]);
        if (isUnmounted) return;
        const scene = createPillScene(canvas, { width: canvas.clientWidth, height: canvas.clientHeight });
        scene.drop(getAboutPagePills());
        destroy = scene.destroy;
      };

      ScrollTrigger.create({ trigger: canvas, start: 'top 70%', once: true, onEnter: start });
      return () => {
        isUnmounted = true;
        destroy?.();
      };
    },
    { scope: canvasRef }
  );

  return <canvas ref={canvasRef} aria-hidden className="block w-full h-[70vh]" />;
};

/** A screen-wide box of draggable pills, filled once it scrolls into view. Desktop only, like the home page scene. */
export const PillPit = () => (useIsMobile() ? null : <Pit />);
