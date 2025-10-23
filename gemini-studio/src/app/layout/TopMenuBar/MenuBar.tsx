import React, { useState } from 'react';
import { ExportDialog } from '@/export/ExportDialog';
import './MenuBar.css';

export const MenuBar = () => {
  const [isExportDialogOpen, setIsExportDialogOpen] = useState(false);

  // This is a bit of a hack to get the canvas.
  // A better solution would be to use a ref passed through context or a store.
  const getCanvas = () => document.querySelector<HTMLCanvasElement>('.main-canvas');

  return (
    <>
      <div className="menu-bar panel">
        <div className="menu-group">
          <button className="menu-item">File</button>
          <button className="menu-item">Edit</button>
          <button className="menu-item">View</button>
          <button className="menu-item">Layer</button>
          <button className="menu-item">AI Tools</button>
        </div>
        <div className="menu-group">
          <button className="menu-item" onClick={() => setIsExportDialogOpen(true)}>
            Export
          </button>
        </div>
      </div>
      <ExportDialog
        isOpen={isExportDialogOpen}
        onClose={() => setIsExportDialogOpen(false)}
        canvas={getCanvas()}
      />
    </>
  );
};