import { StateCreator } from 'zustand';
import { Rect } from '@/editor/types';

export type ToolId =
  | 'select'
  | 'crop'
  | 'brush'
  | 'text'
  | 'ai-object-select'
  | 'ai-upscale'
  | 'prompt-to-image';

export interface BrushSettings {
  size: number;
  opacity: number;
  color: string;
}

export interface TextSettings {
  content: string;
  fontSize: number;
  color: string;
}

export interface ToolSlice {
  activeTool: ToolId;
  setActiveTool: (tool: ToolId) => void;
  selection: Rect | null;
  setSelection: (selection: Rect | null) => void;
  cropRect: Rect | null;
  setCropRect: (rect: Rect | null) => void;
  brush: BrushSettings;
  setBrushSettings: (settings: Partial<BrushSettings>) => void;
  text: TextSettings;
  setTextSettings: (settings: Partial<TextSettings>) => void;
}

export const createToolSlice: StateCreator<ToolSlice, [], [], ToolSlice> = (
  set,
) => ({
  activeTool: 'select',
  setActiveTool: (tool) => set({ activeTool: tool, cropRect: null }), // Reset crop on tool change
  selection: null,
  setSelection: (selection) => set({ selection }),
  cropRect: null,
  setCropRect: (rect) => set({ cropRect: rect }),
  brush: {
    size: 20,
    opacity: 1,
    color: '#000000',
  },
  setBrushSettings: (settings) =>
    set((state) => ({ brush: { ...state.brush, ...settings } })),
  text: {
    content: 'Hello, World!',
    fontSize: 48,
    color: '#000000',
  },
  setTextSettings: (settings) =>
    set((state) => ({ text: { ...state.text, ...settings } })),
});