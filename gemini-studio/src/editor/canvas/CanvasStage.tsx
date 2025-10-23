import React, { useRef, useEffect } from 'react';
import { useEditorStore } from '@/editor/store/editor.store';
import { SelectionOverlay } from './overlays/SelectionOverlay';
import { CropOverlay } from './overlays/CropOverlay';
import { useSelectionTool } from '@/features/tools/SelectionTool/useSelectionTool';
import { useCropTool } from '@/features/tools/CropTool/useCropTool';
import { useBrushTool } from '@/features/tools/BrushTool/useBrushTool';
import { useTextTool } from '@/features/tools/TextTool/useTextTool';
import './CanvasStage.css';

export const CanvasStage = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { width, height, layers, activeTool } = useEditorStore((s) => ({
    width: s.width,
    height: s.height,
    layers: s.layers,
    activeTool: s.activeTool,
  }));

  // Initialize tool hooks
  useSelectionTool(containerRef);
  useCropTool(containerRef);
  useBrushTool(canvasRef, containerRef);
  useTextTool(containerRef);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#FFF';
    ctx.fillRect(0, 0, width, height);

    // Render layers
    layers.forEach((layer) => {
      if (!layer.visible) return;
      ctx.globalAlpha = layer.opacity;
      if (layer.type === 'image' && layer.data instanceof ImageBitmap) {
        ctx.drawImage(layer.data, layer.x, layer.y);
      } else if (layer.type === 'text') {
        ctx.font = `${layer.data.fontSize}px sans-serif`;
        ctx.fillStyle = layer.data.color;
        ctx.fillText(layer.data.content, layer.x, layer.y);
      }
    });

    ctx.globalAlpha = 1.0;
  }, [width, height, layers]);

  return (
    <div ref={containerRef} className="canvas-container">
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="main-canvas"
      />
      <SelectionOverlay />
      {activeTool === 'crop' && <CropOverlay />}
    </div>
  );
};