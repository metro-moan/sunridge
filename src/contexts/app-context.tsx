'use client';

import React, { createContext, useContext, useState, Dispatch, SetStateAction } from 'react';

interface AppContextType {
  addNewButtonText: string;
  setAddNewButtonText: Dispatch<SetStateAction<string>>;
  isDetailView: boolean;
  setIsDetailView: Dispatch<SetStateAction<boolean>>;
  isOverviewPage: boolean;
  setIsOverviewPage: Dispatch<SetStateAction<boolean>>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [addNewButtonText, setAddNewButtonText] = useState('Add New');
  const [isDetailView, setIsDetailView] = useState(false);
  const [isOverviewPage, setIsOverviewPage] = useState(false);

  return (
    <AppContext.Provider value={{ addNewButtonText, setAddNewButtonText, isDetailView, setIsDetailView, isOverviewPage, setIsOverviewPage }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
