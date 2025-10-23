import { useState, useEffect, RefObject } from 'react';
import { useEditorStore } from '@/editor/store/editor.store';
import { Point, Rect } from '@/editor/types';

export const useCropTool = (containerRef: RefObject<HTMLDivElement>) => {
  const { setCropRect, activeTool, width, height } = useEditorStore((s) => ({
    setCropRect: s.setCropRect,
    activeTool: s.activeTool,
    width: s.width,
    height: s.height,
  }));
  const [isDrawing, setIsDrawing] = useState(false);
  const [startPoint, setStartPoint] = useState<Point | null>(null);

  useEffect(() => {
    if (activeTool === 'crop' && !isDrawing) {
      // Initialize crop rect to the full canvas size if it's not set
      setCropRect({ x: 0, y: 0, width, height });
    }
  }, [activeTool, isDrawing, width, height, setCropRect]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || activeTool !== 'crop') {
      return;
    }

    const handleMouseDown = (e: MouseEvent) => {
      setIsDrawing(true);
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setStartPoint({ x, y });
      setCropRect({ x, y, width: 0, height: 0 });
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDrawing || !startPoint) return;
      const rect = container.getBoundingClientRect();
      const endPoint = { x: e.clientX - rect.left, y: e.clientY - rect.top };

      const newCropRect: Rect = {
        x: Math.min(startPoint.x, endPoint.x),
        y: Math.min(startPoint.y, endPoint.y),
        width: Math.abs(startPoint.x - endPoint.x),
        height: Math.abs(startPoint.y - endPoint.y),
      };
      setCropRect(newCropRect);
    };

    const handleMouseUp = () => {
      setIsDrawing(false);
      setStartPoint(null);
    };

    container.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      container.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [containerRef, activeTool, isDrawing, startPoint, setCropRect]);
};