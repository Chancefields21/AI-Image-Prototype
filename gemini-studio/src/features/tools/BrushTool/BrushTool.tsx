import React from 'react';
import { useEditorStore } from '@/editor/store/editor.store';
import { Slider } from '@/shared/components/ui/Slider';
import './BrushTool.css';

export const BrushTool = () => {
  const { brush, setBrushSettings } = useEditorStore((s) => ({
    brush: s.brush,
    setBrushSettings: s.setBrushSettings,
  }));

  return (
    <div className="brush-tool-settings">
      <div className="setting-group">
        <label htmlFor="brush-size">Size</label>
        <Slider
          id="brush-size"
          min={1}
          max={200}
          value={[brush.size]}
          onValueChange={([value]) => setBrushSettings({ size: value })}
        />
      </div>
      <div className="setting-group">
        <label htmlFor="brush-opacity">Opacity</label>
        <Slider
          id="brush-opacity"
          min={0}
          max={1}
          step={0.01}
          value={[brush.opacity]}
          onValueChange={([value]) => setBrushSettings({ opacity: value })}
        />
      </div>
      <div className="setting-group">
        <label htmlFor="brush-color">Color</label>
        <input
          type="color"
          id="brush-color"
          value={brush.color}
          onChange={(e) => setBrushSettings({ color: e.target.value })}
          className="brush-color-picker"
        />
      </div>
    </div>
  );
};