// src/app/(app)/layout.tsx
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { AppProvider } from "@/contexts/app-context";
import { AddNewButton } from "@/components/layout/add-new-button";
import { LoadingScreen } from '@/components/layout/loading-screen';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading, isLoggingOut, showSessionPrompt } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // This effect is a robust guard for all protected routes.
    // It waits until the auth state is fully resolved before making a decision.
    if (!loading) {
      if (!user || showSessionPrompt) {
        // If there's no user, or if there's a user with a pending session prompt,
        // the user is not fully authenticated for this layout. Redirect to login.
        // The login page will handle showing the prompt or the login form.
        router.replace('/login');
      }
    }
  }, [user, loading, showSessionPrompt, router]);

  if (isLoggingOut) {
    return <LoadingScreen message="Logging out..." />;
  }

  // Show a loading screen while auth is pending, if there's no user,
  // or if a session prompt is pending a user action. This prevents content flicker.
  if (loading || !user || showSessionPrompt) {
    return <LoadingScreen message="Authenticating..."/>;
  }

  // If we reach here, the user is authenticated and does not have a pending prompt.
  // Render the main app layout.
  return (
    <AppProvider>
        <div className="w-full bg-muted/40">
        <Header />
        <Sidebar />
        <AddNewButton />
        <main className="min-h-screen p-6 pt-20 sm:pl-20">
            {children}
        </main>
        </div>
    </AppProvider>
  );
}
