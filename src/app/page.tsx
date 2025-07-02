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
      if (user && !showSessionPrompt) {
        // User is fully authenticated, go to the dashboard.
        router.replace('/dashboard');
      } else {
        // This covers two cases:
        // 1. No user is logged in.
        // 2. A user session was found, but the prompt needs to be shown.
        // In both cases, the login page is the correct destination.
        router.replace('/login');
      }
    }
  }, [user, loading, showSessionPrompt, router]);

  // Show a loading screen while the initial auth check and redirect logic runs.
  return <LoadingScreen />;
}
