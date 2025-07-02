// src/app/page.tsx
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { LoadingScreen } from '@/components/layout/loading-screen';

export default function HomePage() {
  const { user, loading, showSessionPrompt } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (user) {
        // A user session exists.
        // If the session prompt should be shown, redirect to login page where it will be displayed.
        // Otherwise, proceed to the dashboard.
        if (showSessionPrompt) {
            router.replace('/login');
        } else {
            router.replace('/dashboard');
        }
      } else {
        // No user, go to login.
        router.replace('/login');
      }
    }
  }, [user, loading, showSessionPrompt, router]);

  return <LoadingScreen />;
}
