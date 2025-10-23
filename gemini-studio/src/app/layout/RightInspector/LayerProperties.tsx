import React from 'react';
import { useEditorStore } from '@/editor/store/editor.store';
import './LayerProperties.css';

export const LayerProperties = () => {
  const { layers, activeLayerId, setActiveLayer } = useEditorStore((s) => ({
    layers: s.layers,
    activeLayerId: s.activeLayerId,
    setActiveLayer: s.setActiveLayer,
  }));

  if (layers.length === 0) {
    return <div className="layer-properties-empty">No layers yet.</div>;
  }

  return (
    <div className="layer-properties">
      {layers.map((layer) => (
        <div
          key={layer.id}
          className={`layer-item ${layer.id === activeLayerId ? 'active' : ''}`}
          onClick={() => setActiveLayer(layer.id)}
        >
          {layer.name}
        </div>
      ))}
    </div>
  );
};