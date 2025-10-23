import React from 'react';
import { useEditorStore } from '@/editor/store/editor.store';
import { Slider } from '@/shared/components/ui/Slider';
import './TextTool.css';

export const TextTool = () => {
  const { text, setTextSettings } = useEditorStore((s) => ({
    text: s.text,
    setTextSettings: s.setTextSettings,
  }));

  return (
    <div className="text-tool-settings">
      <div className="setting-group">
        <label htmlFor="text-content">Text</label>
        <textarea
          id="text-content"
          value={text.content}
          onChange={(e) => setTextSettings({ content: e.target.value })}
          className="text-input"
          rows={3}
        />
      </div>
      <div className="setting-group">
        <label htmlFor="font-size">Font Size</label>
        <Slider
          id="font-size"
          min={1}
          max={300}
          value={[text.fontSize]}
          onValueChange={([value]) => setTextSettings({ fontSize: value })}
        />
      </div>
      <div className="setting-group">
        <label htmlFor="text-color">Color</label>
        <input
          type="color"
          id="text-color"
          value={text.color}
          onChange={(e) => setTextSettings({ color: e.target.value })}
          className="text-color-picker"
        />
      </div>
    </div>
  );
};