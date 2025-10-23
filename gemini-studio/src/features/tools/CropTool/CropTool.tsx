import React from 'react';
import { Button } from '@/shared/components/ui/Button';
import { useEditorStore } from '@/editor/store/editor.store';
import './CropTool.css';

export const CropTool = () => {
  const { setDimensions, cropRect, setCropRect, setActiveTool } = useEditorStore((s) => ({
    setDimensions: s.setDimensions,
    cropRect: s.cropRect,
    setCropRect: s.setCropRect,
    setActiveTool: s.setActiveTool,
  }));

  const handleApply = () => {
    if (cropRect) {
      setDimensions(cropRect.width, cropRect.height);
      // Here you would also need to update the layer data to be cropped
      // This is a simplified version for now.
    }
    setCropRect(null);
    setActiveTool('select');
  };

  const handleCancel = () => {
    setCropRect(null);
    setActiveTool('select');
  };

  return (
    <div className="crop-tool-actions">
      <Button onClick={handleApply} disabled={!cropRect}>
        Apply Crop
      </Button>
      <Button onClick={handleCancel} variant="secondary">
        Cancel
      </Button>
    </div>
  );
};