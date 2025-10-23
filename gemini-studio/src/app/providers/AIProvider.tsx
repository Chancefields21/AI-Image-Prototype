import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useMemo,
} from 'react';
import {
  getGeminiApiKey,
  promptAndSaveApiKey,
} from '@/infrastructure/ai/gemini/GeminiConfig';
import {
  GeminiClient,
  GeminiModelId,
} from '@/infrastructure/ai/gemini/GeminiClient';

interface AIContextType {
  client: GeminiClient | null;
  model: GeminiModelId;
  setModel: (model: GeminiModelId) => void;
  isReady: boolean;
}

const AIContext = createContext<AIContextType | null>(null);

export const AIProvider = ({ children }: { children: React.ReactNode }) => {
  const [client, setClient] = useState<GeminiClient | null>(null);
  const [model, setModel] = useState<GeminiModelId>('gemini-1.5-flash');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let apiKey = getGeminiApiKey();
    if (!apiKey) {
      apiKey = promptAndSaveApiKey();
    }

    if (apiKey) {
      const geminiClient = new GeminiClient(apiKey);
      setClient(geminiClient);
      setIsReady(true);
    } else {
      // Handle the case where the user doesn't provide a key.
      // For now, we'll just log an error. A real app would show a persistent dialog.
      console.error('Gemini API Key is required to use AI features.');
    }
  }, []);

  const value = useMemo(
    () => ({ client, model, setModel, isReady }),
    [client, model, isReady],
  );

  return <AIContext.Provider value={value}>{children}</AIContext.Provider>;
};

export const useAI = (): AIContextType => {
  const context = useContext(AIContext);
  if (!context) {
    throw new Error('useAI must be used within an AIProvider');
  }
  return context;
};