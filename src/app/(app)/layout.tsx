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
    // If auth state is not loading and there is no user or a session prompt is active, redirect to login
    if (!loading && (!user || showSessionPrompt)) {
      router.replace('/login');
    }
  }, [user, loading, showSessionPrompt, router]);

  if (isLoggingOut) {
    return <LoadingScreen message="Logging out..." />;
  }

  // While loading or if no user, show loading screen to prevent flicker
  if (loading || !user) {
    return <LoadingScreen message="Authenticating..."/>;
  }

  // If authenticated, render the main app layout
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
