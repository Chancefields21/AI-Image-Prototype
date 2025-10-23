import React from 'react';
import './AIPresetsCarousel.css';

export const AIPresetsCarousel = () => {
  const presets = ['AI Enhance', 'AI Cartoonify', 'AI Style Transfer'];
  return (
    <div className="ai-presets-carousel">
      {presets.map((preset) => (
        <div key={preset} className="preset-card">
          {preset}
        </div>
      ))}
    </div>
  );
};