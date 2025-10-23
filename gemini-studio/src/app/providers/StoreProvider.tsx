import React from 'react';

// Zustand's default create() API creates a global, singleton store.
// A provider is only necessary if you need to create multiple stores or
// provide a specific store instance to a component subtree, which is not
// required for this application's architecture.
// We include this component to match the requested file structure.
export const StoreProvider = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
};