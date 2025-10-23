import React from 'react';
import { Button } from '@/shared/components/ui/Button';
import { useRemoveBackground } from '../hooks/useRemoveBackground';
import { useObjectFill } from '../hooks/useObjectFill';
import { useUpscale } from '../hooks/useUpscale';
import './AIActionsPane.css';

export const AIActionsPane = () => {
  const { execute: removeBackground, isLoading: isRemovingBg } = useRemoveBackground();
  const { execute: objectFill, isLoading: isFilling } = useObjectFill();
  const { execute: upscale, isLoading: isUpscaling } = useUpscale();

  return (
    <div className="ai-actions-pane">
      <Button onClick={() => removeBackground()} disabled={isRemovingBg}>
        {isRemovingBg ? 'Removing...' : 'Remove Background'}
      </Button>
      <Button onClick={() => objectFill('a field of flowers')} disabled={isFilling}>
        {isFilling ? 'Filling...' : 'Object Select Fill'}
      </Button>
      <Button onClick={() => upscale(2)} disabled={isUpscaling}>
        {isUpscaling ? 'Upscaling...' : 'Upscale Image (2x)'}
      </Button>
      <Button>Generate</Button>
    </div>
  );
};