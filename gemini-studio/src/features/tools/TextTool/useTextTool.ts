import { useEffect, RefObject } from 'react';
import { useEditorStore } from '@/editor/store/editor.store';

export const useTextTool = (containerRef: RefObject<HTMLDivElement>) => {
  const { activeTool, text, addLayer } = useEditorStore((s) => ({
    activeTool: s.activeTool,
    text: s.text,
    addLayer: s.addLayer,
  }));

  useEffect(() => {
    const container = containerRef.current;
    if (!container || activeTool !== 'text') {
      return;
    }

    const handleClick = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      addLayer({
        type: 'text',
        name: `Text: ${text.content.substring(0, 15)}`,
        visible: true,
        opacity: 1,
        x,
        y,
        data: text,
      });
    };

    container.addEventListener('click', handleClick);

    return () => {
      container.removeEventListener('click', handleClick);
    };
  }, [containerRef, activeTool, text, addLayer]);
};