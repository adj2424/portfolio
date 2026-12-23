'use client';

import { createContext, useContext, useMemo, useState } from 'react';

interface CursorState {
  isHovering: boolean;
  preview: { src: string | null; isVisible: boolean };
}

interface CursorActions {
  setHovering: (isHovering: boolean) => void;
  /** Loads a preview image without showing it yet. */
  loadPreview: (src: string) => void;
  setPreviewVisible: (isVisible: boolean) => void;
  /** Clears everything. Needed when the hovered element is removed, because it never fires mouseleave. */
  reset: () => void;
}

const idle: CursorState = { isHovering: false, preview: { src: null, isVisible: false } };

// Two contexts, so setting the cursor from a section doesn't re-render that section.
const StateContext = createContext<CursorState>(idle);
const ActionsContext = createContext<CursorActions | null>(null);

export const CursorProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, setState] = useState(idle);

  const actions = useMemo<CursorActions>(
    () => ({
      setHovering: isHovering => setState(prev => ({ ...prev, isHovering })),
      loadPreview: src => setState(prev => ({ ...prev, preview: { ...prev.preview, src } })),
      setPreviewVisible: isVisible => setState(prev => ({ ...prev, preview: { ...prev.preview, isVisible } })),
      reset: () => setState(idle)
    }),
    []
  );

  return (
    <ActionsContext.Provider value={actions}>
      <StateContext.Provider value={state}>{children}</StateContext.Provider>
    </ActionsContext.Provider>
  );
};

export const useCursorState = (): CursorState => useContext(StateContext);

export const useCursor = (): CursorActions => {
  const actions = useContext(ActionsContext);
  if (!actions) throw new Error('useCursor must be used within a CursorProvider');
  return actions;
};
