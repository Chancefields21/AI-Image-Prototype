import { StateCreator } from 'zustand';
import { DocumentSlice } from './document.slice';
import { LayersLiteSlice } from './layers-lite.slice';
import { ToolSlice } from './tool.slice';
import { PERFORMANCE_CONFIG } from '@/config/performance.config';

type HistoryState = Pick<LayersLiteSlice & DocumentSlice, 'layers' | 'width' | 'height'>;

export interface HistorySlice {
  past: HistoryState[];
  future: HistoryState[];
  addHistory: (state: HistoryState) => void;
  undo: () => HistoryState | null;
  redo: () => HistoryState | null;
}

export const createHistorySlice: StateCreator<
  DocumentSlice & LayersLiteSlice & ToolSlice & HistorySlice,
  [],
  [],
  HistorySlice
> = (set, get) => ({
  past: [],
  future: [],
  addHistory: (state) => {
    set((s) => ({
      past: [...s.past, state].slice(-PERFORMANCE_CONFIG.undoStackLimit),
      future: [], // Clear future on new action
    }));
  },
  undo: () => {
    const { past, future } = get();
    if (past.length === 0) return null;
    const previous = past[past.length - 1];
    const newPast = past.slice(0, past.length - 1);
    const currentState = {
      layers: get().layers,
      width: get().width,
      height: get().height,
    };
    set({ past: newPast, future: [currentState, ...future] });
    return previous;
  },
  redo: () => {
    const { past, future } = get();
    if (future.length === 0) return null;
    const next = future[0];
    const newFuture = future.slice(1);
    const currentState = {
      layers: get().layers,
      width: get().width,
      height: get().height,
    };
    set({ past: [...past, currentState], future: newFuture });
    return next;
  },
});