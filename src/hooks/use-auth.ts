// src/hooks/use-auth.ts
'use client';

import { useContext } from 'react';
import { AuthContext } from '@/contexts/auth-context';
import type { User } from 'firebase/auth';
import type { Dispatch, SetStateAction } from 'react';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  loadingMessage: string;
  setLoadingMessage: Dispatch<SetStateAction<string>>;
  showSessionPrompt: boolean;
  setShowSessionPrompt: Dispatch<SetStateAction<boolean>>;
}


export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
