import { useState, useCallback, useRef } from 'react';
import { useAI } from '@/app/providers/AIProvider';

type TaskStatus = 'idle' | 'loading' | 'success' | 'error';

export const useGeminiTask = <T, Args extends any[]>(
  taskFn: (...args: Args) => Promise<T>,
) => {
  const { isReady } = useAI();
  const [status, setStatus] = useState<TaskStatus>('idle');
  const [error, setError] = useState<Error | null>(null);
  const [data, setData] = useState<T | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const execute = useCallback(
    async (...args: Args) => {
      if (!isReady) {
        console.error('AI Provider is not ready. Cannot execute task.');
        setStatus('error');
        setError(new Error('AI Provider not ready.'));
        return;
      }

      // Cancel any previous ongoing task
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      setStatus('loading');
      setError(null);
      setData(null);

      try {
        // Here you would pass the AbortSignal to the underlying SDK if it supports it.
        // The @google/generative-ai SDK currently does not support AbortSignal directly
        // in the `generateContent` method. This is a placeholder for that capability.
        const result = await taskFn(...args);

        if (abortControllerRef.current.signal.aborted) {
          setStatus('idle'); // Or a 'cancelled' state
          return;
        }

        setData(result);
        setStatus('success');
      } catch (e) {
        if (e instanceof Error && e.name !== 'AbortError') {
          console.error('Gemini task failed:', e);
          setError(e);
          setStatus('error');
        } else {
          setStatus('idle'); // Task was cancelled
        }
      }
    },
    [isReady, taskFn],
  );

  const cancel = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  };

  return { execute, cancel, status, data, error, isLoading: status === 'loading' };
};