
'use client';

import React, { createContext, useContext, useState, Dispatch, SetStateAction } from 'react';

// This context will hold the state values. Components that only read the state will consume this.
interface AppStateContextType {
  addNewButtonText: string;
  isOverviewPage: boolean;
}

// This context will hold the state setter functions. Components that only write to the state will consume this.
interface AppDispatchContextType {
  setAddNewButtonText: Dispatch<SetStateAction<string>>;
  setIsOverviewPage: Dispatch<SetStateAction<boolean>>;
}

const AppStateContext = createContext<AppStateContextType | undefined>(undefined);
const AppDispatchContext = createContext<AppDispatchContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [addNewButtonText, setAddNewButtonText] = useState('Add New');
  const [isOverviewPage, setIsOverviewPage] = useState(false);

  // The state and dispatch values are provided via separate contexts.
  return (
    <AppStateContext.Provider value={{ addNewButtonText, isOverviewPage }}>
      <AppDispatchContext.Provider value={{ setAddNewButtonText, setIsOverviewPage }}>
        {children}
      </AppDispatchContext.Provider>
    </AppStateContext.Provider>
  );
}

// Custom hook for components that need to read the state.
export function useAppState() {
  const context = useContext(AppStateContext);
  if (context === undefined) {
    throw new Error('useAppState must be used within an AppProvider');
  }
  return context;
}

// Custom hook for components that need to update the state.
export function useAppDispatch() {
  const context = useContext(AppDispatchContext);
  if (context === undefined) {
    throw new Error('useAppDispatch must be used within an AppProvider');
  }
  return context;
}
