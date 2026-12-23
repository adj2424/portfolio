'use client';

import { useEffect, useRef, useState } from 'react';
import { useIsMobile } from '@/hooks/device';
import { useCursorState } from '@/providers/CursorProvider';

const FollowingCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const { isHovering, preview } = useCursorState();
  const [isMouseDown, setIsMouseDown] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX - 25}px, ${e.clientY - 25}px, 0)`;
      }
    };
    const handleMouseDown = () => setIsMouseDown(true);
    const handleMouseUp = () => setIsMouseDown(false);

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const scale = (isHovering ? 0.45 : 1) * (isMouseDown ? 0.6 : 1);
  // size of outer circle - 1
  const innerSize = isHovering ? 49 : 0;

  return (
    <div ref={cursorRef} aria-hidden className="fixed left-0 top-0 pointer-events-none z-[5]">
      <div
        style={{ transform: `scale(${scale})`, opacity: isHovering ? 0.75 : 1 }}
        className="absolute flex items-center justify-center w-[50px] h-[50px] border-[2px] border-accent rounded-full transition-all duration-500 ease-in-out z-[1]"
      >
        <div
          style={{ width: innerSize, height: innerSize }}
          className="bg-accent rounded-full transition-all duration-500"
        />
      </div>
      <div style={{ width: 'clamp(210px, 27vw, 540px)' }}>
        {preview.src ? (
          // A plain img, because the source changes on hover and has to show at once.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={preview.src}
            alt=""
            style={{ opacity: preview.isVisible ? 1 : 0 }}
            className="absolute left-[25px] top-[25px] transition-all duration-500 ease-in-out"
          />
        ) : null}
      </div>
    </div>
  );
};

export const Cursor = () => (useIsMobile() ? null : <FollowingCursor />);
