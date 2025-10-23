import { describe, it, expect } from 'vitest';
import { createStore } from 'zustand';
import { createHistorySlice, HistorySlice } from '../history.slice';
import { LayersLiteSlice, createLayersLiteSlice } from '../layers-lite.slice';
import { DocumentSlice, createDocumentSlice } from '../document.slice';
import { ToolSlice, createToolSlice } from '../tool.slice';

type TestState = HistorySlice & LayersLiteSlice & DocumentSlice & ToolSlice;

const setupStore = () =>
  createStore<TestState>()((...a) => ({
    ...createHistorySlice(...a),
    ...createLayersLiteSlice(...a),
    ...createDocumentSlice(...a),
    ...createToolSlice(...a),
  }));

describe('history slice', () => {
  it('should add to past history', () => {
    const store = setupStore();
    const initialState = {
      layers: store.getState().layers,
      width: store.getState().width,
      height: store.getState().height,
    };

    store.getState().addHistory(initialState);
    store.getState().setDimensions(500, 500);

    const currentState = {
      layers: store.getState().layers,
      width: store.getState().width,
      height: store.getState().height,
    };
    store.getState().addHistory(currentState);

    expect(store.getState().past.length).toBe(2);
  });

  it('should undo to the previous state', () => {
    const store = setupStore();
    const initialState = {
      layers: store.getState().layers,
      width: 1024,
      height: 1024,
    };
    store.getState().addHistory(initialState);
    store.getState().setDimensions(500, 500);

    const undoneState = store.getState().undo();
    expect(undoneState?.width).toBe(1024);
    expect(store.getState().future.length).toBe(1);
  });

  it('should redo to the future state', () => {
    const store = setupStore();
    const initialState = {
      layers: store.getState().layers,
      width: 1024,
      height: 1024,
    };
    store.getState().addHistory(initialState);
    store.getState().setDimensions(500, 500);

    store.getState().undo();
    const redoneState = store.getState().redo();

    expect(redoneState?.width).toBe(500);
    expect(store.getState().future.length).toBe(0);
  });
});