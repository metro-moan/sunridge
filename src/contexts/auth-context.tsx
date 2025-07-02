// src/contexts/auth-context.tsx
'use client';

import React, { createContext, useState, useEffect, ReactNode, Dispatch, SetStateAction } from 'react';
import type { User } from 'firebase/auth';
import { onAuthChange, checkSessionPersistence } from '@/services/auth';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  loadingMessage: string;
  setLoadingMessage: Dispatch<SetStateAction<string>>;
  showSessionPrompt: boolean;
  setShowSessionPrompt: Dispatch<SetStateAction<boolean>>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingMessage, setLoadingMessage] = useState('Checking session...');
  const [showSessionPrompt, setShowSessionPrompt] = useState(false);

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    let isInitialAuth = true;

    const initializeAuth = async () => {
      try {
        await checkSessionPersistence();
        unsubscribe = onAuthChange((firebaseUser) => {
          if (firebaseUser) {
            // If it's the initial check and a user is found, show the prompt.
            if (isInitialAuth) {
              setShowSessionPrompt(true);
            }
            setUser(firebaseUser);
          } else {
            // If no user, clear all related state.
            setUser(null);
            setShowSessionPrompt(false);
          }
          setLoading(false);
          setLoadingMessage('Authenticating...'); // Reset message for future loads
          isInitialAuth = false; // Subsequent changes are not initial.
        });
      } catch (error) {
        console.error("Failed to initialize auth persistence:", error);
        setLoading(false);
      }
    };

    initializeAuth();

    // Cleanup subscription on unmount
    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  const value = { user, loading, setLoading, loadingMessage, setLoadingMessage, showSessionPrompt, setShowSessionPrompt };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
