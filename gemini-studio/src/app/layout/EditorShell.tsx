import React from 'react';
import { MenuBar } from './TopMenuBar/MenuBar';
import { ToolSidebar } from './LeftToolSidebar/ToolSidebar';
import { Inspector } from './RightInspector/Inspector';
import { BottomBar } from './BottomBar/BottomBar';
import { CanvasStage } from '@/editor/canvas/CanvasStage';
import './EditorShell.css';

export const EditorShell = () => {
  return (
    <div className="editor-shell">
      <div className="shell-top">
        <MenuBar />
      </div>
      <div className="shell-left">
        <ToolSidebar />
      </div>
      <div className="shell-main">
        <CanvasStage />
      </div>
      <div className="shell-right">
        <Inspector />
      </div>
      <div className="shell-bottom">
        <BottomBar />
      </div>
    </div>
  );
};