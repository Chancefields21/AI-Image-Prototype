import { GoogleGenerativeAI } from '@google/generative-ai';

/**
 * Defines the order of discovery for the Gemini API key.
 */
export const getGeminiApiKey = (): string | null => {
  // 1. Check for AI Studio injected key
  if (window.AI_STUDIO_API_KEY) {
    return window.AI_STUDIO_API_KEY;
  }
  // 2. Check for Vite environment variable
  if (import.meta.env.VITE_GEMINI_API_KEY) {
    return import.meta.env.VITE_GEMINI_API_KEY;
  }
  // 3. Check localStorage
  const storedKey = localStorage.getItem('GEMINI_API_KEY');
  if (storedKey) {
    return storedKey;
  }

  return null;
};

/**
 * Prompts the user to enter their API key and saves it to localStorage.
 * In a real app, this would trigger a dialog. For now, we use a simple prompt.
 * @returns The entered API key or null if the user cancelled.
 */
export const promptAndSaveApiKey = (): string | null => {
  const key = window.prompt(
    'Please enter your Gemini API Key. It will be stored in your browser\'s localStorage.',
  );
  if (key) {
    localStorage.setItem('GEMINI_API_KEY', key);
    return key;
  }
  return null;
};

// This is a placeholder for the actual AI Studio key type.
declare global {
  interface Window {
    AI_STUDIO_API_KEY?: string;
  }
}