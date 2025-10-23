import React, { useState, useRef } from 'react';
import { Dialog } from '@/shared/components/ui/Dialog';
import { Button } from '@/shared/components/ui/Button';
import { exportCanvas } from './ExportService';
import { saveAs } from '@/shared/utils/blobs';
import './ExportDialog.css';

interface ExportDialogProps {
  isOpen: boolean;
  onClose: () => void;
  canvas: HTMLCanvasElement | null;
}

export const ExportDialog = ({ isOpen, onClose, canvas }: ExportDialogProps) => {
  const [format, setFormat] = useState<'image/png' | 'image/jpeg'>('image/png');
  const [quality, setQuality] = useState(0.9);
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    if (!canvas) return;
    setIsExporting(true);
    try {
      const blob = await exportCanvas(canvas, format, quality);
      saveAs(blob, `gemini-studio-export.${format.split('/')[1]}`);
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. See console for details.');
    } finally {
      setIsExporting(false);
      onClose();
    }
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose} title="Export Image">
      <div className="export-dialog-content">
        <div className="form-group">
          <label htmlFor="format">Format</label>
          <select
            id="format"
            value={format}
            onChange={(e) => setFormat(e.target.value as any)}
            className="export-select"
          >
            <option value="image/png">PNG</option>
            <option value="image/jpeg">JPEG</option>
          </select>
        </div>
        {format === 'image/jpeg' && (
          <div className="form-group">
            <label htmlFor="quality">Quality</label>
            <input
              type="range"
              id="quality"
              min="0.1"
              max="1"
              step="0.1"
              value={quality}
              onChange={(e) => setQuality(parseFloat(e.target.value))}
            />
            <span>{quality.toFixed(1)}</span>
          </div>
        )}
        <Button onClick={handleExport} disabled={isExporting}>
          {isExporting ? 'Exporting...' : 'Export'}
        </Button>
      </div>
    </Dialog>
  );
};