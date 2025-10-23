import React, { useState, useRef } from 'react';
import { EditorShell } from './layout/EditorShell';
import { WelcomeModal } from '@/welcome/WelcomeModal';
import { useEditorStore } from './editor/store/editor.store';
import { useAI } from './providers/AIProvider';
import { AITaskService } from './features/ai/services/AITasks';

function App() {
  const [isWelcomeModalOpen, setIsWelcomeModalOpen] = useState(true);
  const { addLayer, setDimensions } = useEditorStore();
  const { client, model } = useAI();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleNewFromFile = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const bitmap = await createImageBitmap(file);
    addLayer({
      type: 'image',
      name: file.name,
      visible: true,
      opacity: 1,
      x: 0,
      y: 0,
      data: bitmap,
    });
    setDimensions(bitmap.width, bitmap.height);
    setIsWelcomeModalOpen(false);
  };

  const handleNewFromPrompt = async () => {
    const prompt = window.prompt('Enter a prompt for the image:');
    if (!prompt || !client) return;

    const service = new AITaskService(client, model);
    const { image } = await service.promptToImage(prompt);
    addLayer({
      type: 'image',
      name: `AI: ${prompt.substring(0, 20)}`,
      visible: true,
      opacity: 1,
      x: 0,
      y: 0,
      data: image,
    });
    setDimensions(image.width, image.height);
    setIsWelcomeModalOpen(false);
  };

  return (
    <>
      <EditorShell />
      <WelcomeModal
        isOpen={isWelcomeModalOpen}
        onClose={() => setIsWelcomeModalOpen(false)}
        onNewFromFile={handleNewFromFile}
        onNewFromPrompt={handleNewFromPrompt}
      />
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: 'none' }}
        accept="image/*"
      />
    </>
  );
}

export default App;