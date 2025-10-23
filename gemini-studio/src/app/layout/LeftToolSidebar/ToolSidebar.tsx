import React from 'react';
import { useEditorStore } from '@/editor/store/editor.store';
import { TOOL_ITEMS } from './tool.items';
import { IconButton } from '@/shared/components/ui/IconButton';
import { Tooltip } from '@/shared/components/ui/Tooltip';
import './ToolSidebar.css';

export const ToolSidebar = () => {
  const { activeTool, setActiveTool } = useEditorStore((s) => ({
    activeTool: s.activeTool,
    setActiveTool: s.setActiveTool,
  }));

  return (
    <div className="tool-sidebar panel">
      <div className="tool-group">
        {TOOL_ITEMS.map(({ id, label, Icon }) => (
          <Tooltip key={id} content={label}>
            <IconButton
              aria-label={label}
              isActive={activeTool === id}
              onClick={() => setActiveTool(id)}
            >
              <Icon size={20} />
            </IconButton>
          </Tooltip>
        ))}
      </div>
    </div>
  );
};