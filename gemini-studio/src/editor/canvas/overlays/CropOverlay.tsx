import React from 'react';
import { useEditorStore } from '@/editor/store/editor.store';
import './CropOverlay.css';

export const CropOverlay = () => {
  const cropRect = useEditorStore((s) => s.cropRect);

  if (!cropRect) {
    return null;
  }

  const { x, y, width, height } = cropRect;

  return (
    <>
      <div className="crop-scrim" style={{ left: 0, top: 0, width: '100%', height: y }} />
      <div className="crop-scrim" style={{ left: 0, top: y, width: x, height: height }} />
      <div className="crop-scrim" style={{ left: x + width, top: y, right: 0, height: height }} />
      <div className="crop-scrim" style={{ left: 0, top: y + height, width: '100%', bottom: 0 }} />
      <div
        className="crop-box"
        style={{
          left: x,
          top: y,
          width: width,
          height: height,
        }}
      >
        <div className="crop-handle top-left" />
        <div className="crop-handle top-center" />
        <div className="crop-handle top-right" />
        <div className="crop-handle middle-left" />
        <div className="crop-handle middle-right" />
        <div className="crop-handle bottom-left" />
        <div className="crop-handle bottom-center" />
        <div className="crop-handle bottom-right" />
      </div>
    </>
  );
};