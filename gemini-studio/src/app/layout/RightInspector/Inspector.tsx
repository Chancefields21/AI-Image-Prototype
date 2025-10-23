import React from 'react';
import { useEditorStore } from '@/editor/store/editor.store';
import { LayerProperties } from './LayerProperties';
import { AIPresetsCarousel } from './AIPresetsCarousel';
import { ModelSelector } from './ModelSelector';
import { AIActionsPane } from './AIActionsPane';
import { Panel } from '@/shared/components/common/Panel';
import { CropTool } from '@/features/tools/CropTool/CropTool';
import { BrushTool } from '@/features/tools/BrushTool/BrushTool';
import { TextTool } from '@/features/tools/TextTool/TextTool';
import './Inspector.css';

export const Inspector = () => {
  const activeTool = useEditorStore((s) => s.activeTool);

  return (
    <div className="inspector">
      {activeTool === 'crop' && (
        <Panel title="Crop Tool">
          <CropTool />
        </Panel>
      )}
      {activeTool === 'brush' && (
        <Panel title="Brush Tool">
          <BrushTool />
        </Panel>
      )}
      {activeTool === 'text' && (
        <Panel title="Text Tool">
          <TextTool />
        </Panel>
      )}

      <Panel title="Layers" collapsible>
        <LayerProperties />
      </Panel>
      <Panel title="AI Presets" collapsible>
        <AIPresetsCarousel />
      </Panel>
      <Panel title="Model" collapsible>
        <ModelSelector />
      </Panel>
      <Panel title="AI Actions">
        <AIActionsPane />
      </Panel>
    </div>
  );
};