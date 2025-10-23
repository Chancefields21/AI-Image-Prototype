import React from 'react';
import { useEditorStore } from '@/editor/store/editor.store';
import './SelectionOverlay.css';

export const SelectionOverlay = () => {
  const selection = useEditorStore((s) => s.selection);

  if (!selection) {
    return null;
  }

  const { x, y, width, height } = selection;

  return (
    <div
      className="selection-overlay"
      style={{
        left: x,
        top: y,
        width: width,
        height: height,
      }}
    />
  );
};