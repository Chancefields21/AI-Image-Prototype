import { useState, useEffect, RefObject } from 'react';
import { useEditorStore } from '@/editor/store/editor.store';
import { Point } from '@/editor/types';

export const useBrushTool = (
  canvasRef: RefObject<HTMLCanvasElement>,
  containerRef: RefObject<HTMLDivElement>,
) => {
  const { activeTool, brush } = useEditorStore((s) => ({
    activeTool: s.activeTool,
    brush: s.brush,
  }));
  const [isDrawing, setIsDrawing] = useState(false);
  const [lastPoint, setLastPoint] = useState<Point | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || activeTool !== 'brush') {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleMouseDown = (e: MouseEvent) => {
      setIsDrawing(true);
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setLastPoint({ x, y });
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDrawing || !lastPoint) return;
      const rect = container.getBoundingClientRect();
      const currentPoint = { x: e.clientX - rect.left, y: e.clientY - rect.top };

      ctx.beginPath();
      ctx.moveTo(lastPoint.x, lastPoint.y);
      ctx.lineTo(currentPoint.x, currentPoint.y);
      ctx.strokeStyle = brush.color;
      ctx.lineWidth = brush.size;
      ctx.globalAlpha = brush.opacity;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();

      setLastPoint(currentPoint);
    };

    const handleMouseUp = () => {
      setIsDrawing(false);
      setLastPoint(null);
      ctx.globalAlpha = 1.0;
      // Here you would add the drawing to the history stack
    };

    container.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      container.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [canvasRef, containerRef, activeTool, isDrawing, lastPoint, brush]);
};