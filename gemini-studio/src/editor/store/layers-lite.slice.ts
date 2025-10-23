import { StateCreator } from 'zustand';

// A simplified layer type for the MVP
export interface Layer {
  id: string;
  type: 'image' | 'text';
  name: string;
  visible: boolean;
  opacity: number; // 0-1
  x: number;
  y: number;
  width?: number;
  height?: number;
  data: any; // Could be ImageBitmap for 'image' or text content for 'text'
}

export interface LayersLiteSlice {
  layers: Layer[];
  activeLayerId: string | null;
  addLayer: (layer: Omit<Layer, 'id'>) => void;
  deleteLayer: (id: string) => void;
  setActiveLayer: (id: string | null) => void;
  updateLayer: (id: string, updates: Partial<Layer>) => void;
}

export const createLayersLiteSlice: StateCreator<
  LayersLiteSlice,
  [],
  [],
  LayersLiteSlice
> = (set) => ({
  layers: [],
  activeLayerId: null,
  addLayer: (layer) =>
    set((state) => ({
      layers: [...state.layers, { ...layer, id: crypto.randomUUID() }],
    })),
  deleteLayer: (id) =>
    set((state) => ({
      layers: state.layers.filter((l) => l.id !== id),
      activeLayerId: state.activeLayerId === id ? null : state.activeLayerId,
    })),
  setActiveLayer: (id) => set({ activeLayerId: id }),
  updateLayer: (id, updates) =>
    set((state) => ({
      layers: state.layers.map((l) => (l.id === id ? { ...l, ...updates } : l)),
    })),
});