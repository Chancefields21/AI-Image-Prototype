import { StateCreator } from 'zustand';

export interface DocumentSlice {
  documentName: string;
  setDocumentName: (name: string) => void;
  width: number;
  height: number;
  setDimensions: (width: number, height: number) => void;
}

export const createDocumentSlice: StateCreator<
  DocumentSlice,
  [],
  [],
  DocumentSlice
> = (set) => ({
  documentName: 'Untitled',
  width: 1024,
  height: 1024,
  setDocumentName: (name) => set({ documentName: name }),
  setDimensions: (width, height) => set({ width, height }),
});