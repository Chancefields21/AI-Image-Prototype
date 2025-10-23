import React from 'react';
import { Dialog } from '@/shared/components/ui/Dialog';
import { Button } from '@/shared/components/ui/Button';
import './WelcomeModal.css';

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNewFromFile: () => void;
  onNewFromPrompt: () => void;
}

export const WelcomeModal = ({
  isOpen,
  onClose,
  onNewFromFile,
  onNewFromPrompt,
}: WelcomeModalProps) => {
  // Recents would be loaded from localStorage here
  const recents: any[] = [];

  return (
    <Dialog isOpen={isOpen} onClose={onClose} title="Welcome to Gemini Studio">
      <div className="welcome-modal-content">
        <div className="welcome-actions">
          <Button onClick={onNewFromFile}>New from File</Button>
          <Button onClick={onNewFromPrompt} variant="secondary">
            New from Prompt
          </Button>
        </div>
        <div className="welcome-recents">
          <h4>Recents</h4>
          {recents.length === 0 ? (
            <p>No recent projects.</p>
          ) : (
            <div>{/* List recents here */}</div>
          )}
        </div>
      </div>
    </Dialog>
  );
};