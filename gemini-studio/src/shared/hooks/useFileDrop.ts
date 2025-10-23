import { useEffect, useCallback, RefObject } from 'react';

export const useFileDrop = (
  ref: RefObject<HTMLElement>,
  onFileDrop: (file: File) => void,
) => {
  const handleDragOver = useCallback((e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();

      if (e.dataTransfer?.files && e.dataTransfer.files.length > 0) {
        onFileDrop(e.dataTransfer.files[0]);
        e.dataTransfer.clearData();
      }
    },
    [onFileDrop],
  );

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    element.addEventListener('dragover', handleDragOver);
    element.addEventListener('drop', handleDrop);

    return () => {
      element.removeEventListener('dragover', handleDragOver);
      element.removeEventListener('drop', handleDrop);
    };
  }, [ref, handleDragOver, handleDrop]);
};