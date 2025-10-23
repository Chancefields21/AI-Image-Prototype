import { create } from 'zustand';
import { createDocumentSlice, DocumentSlice } from './document.slice';
import { createLayersLiteSlice, LayersLiteSlice } from './layers-lite.slice';
import { createToolSlice, ToolSlice } from './tool.slice';
import { createHistorySlice, HistorySlice } from './history.slice';

export type EditorStore = DocumentSlice &
  LayersLiteSlice &
  ToolSlice &
  HistorySlice;

export const useEditorStore = create<EditorStore>()((...a) => ({
  ...createDocumentSlice(...a),
  ...createLayersLiteSlice(...a),
  ...createToolSlice(...a),
  ...createHistorySlice(...a),
}));