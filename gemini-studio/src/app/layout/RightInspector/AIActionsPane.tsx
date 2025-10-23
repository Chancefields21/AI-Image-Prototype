import React from 'react';
import { Button } from '@/shared/components/ui/Button';
import './AIActionsPane.css';

export const AIActionsPane = () => {
  return (
    <div className="ai-actions-pane">
      <Button>Remove Background</Button>
      <Button>Object Select Fill</Button>
      <Button>Upscale Image</Button>
      <Button>Generate</Button>
    </div>
  );
};