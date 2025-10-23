import React from 'react';
import { useAI } from '@/app/providers/AIProvider';
import { GeminiModelId } from '@/infrastructure/ai/gemini/GeminiClient';
import './ModelSelector.css';

export const ModelSelector = () => {
  const { model, setModel, isReady } = useAI();
  const models: GeminiModelId[] = ['gemini-1.5-flash', 'gemini-1.5-pro'];

  if (!isReady) {
    return <div className="model-selector-loading">Initializing AI...</div>;
  }

  return (
    <div className="model-selector">
      <select
        value={model}
        onChange={(e) => setModel(e.target.value as GeminiModelId)}
        className="model-select-dropdown"
      >
        {models.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>
    </div>
  );
};