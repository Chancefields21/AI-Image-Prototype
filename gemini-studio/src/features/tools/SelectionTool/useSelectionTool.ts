import { useState, useEffect, RefObject } from 'react';
import { useEditorStore } from '@/editor/store/editor.store';
import { Point, Rect } from '@/editor/types';

export const useSelectionTool = (
  containerRef: RefObject<HTMLDivElement>,
) => {
  const { setSelection, activeTool } = useEditorStore((s) => ({
    setSelection: s.setSelection,
    activeTool: s.activeTool,
  }));
  const [isDrawing, setIsDrawing] = useState(false);
  const [startPoint, setStartPoint] = useState<Point | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || activeTool !== 'select') {
      return;
    }

    const handleMouseDown = (e: MouseEvent) => {
      setIsDrawing(true);
      const rect = container.getBoundingClientRect();
      setStartPoint({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      setSelection(null);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDrawing || !startPoint) return;
      const rect = container.getBoundingClientRect();
      const endPoint = { x: e.clientX - rect.left, y: e.clientY - rect.top };

      const newSelection: Rect = {
        x: Math.min(startPoint.x, endPoint.x),
        y: Math.min(startPoint.y, endPoint.y),
        width: Math.abs(startPoint.x - endPoint.x),
        height: Math.abs(startPoint.y - endPoint.y),
      };
      setSelection(newSelection);
    };

    const handleMouseUp = () => {
      setIsDrawing(false);
      setStartPoint(null);
      // Final selection is already in the store
    };

    container.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      container.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [containerRef, activeTool, isDrawing, startPoint, setSelection]);
};