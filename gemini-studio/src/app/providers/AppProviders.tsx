import React from 'react';
import { AIProvider } from './AIProvider';
import { StoreProvider } from './StoreProvider';

export const AppProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <StoreProvider>
      <AIProvider>{children}</AIProvider>
    </StoreProvider>
  );
};