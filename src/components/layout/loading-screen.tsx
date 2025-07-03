// src/components/layout/loading-screen.tsx
'use client';

import { Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LoadingScreenProps {
  show?: boolean;
  message?: string;
}

export function LoadingScreen({ show = true, message }: LoadingScreenProps) {
  const displayText =
    message === 'Checking session...' || !message
      ? 'Oudtshoorn Van Farming (Pvt) Ltd'
      : message;

  return (
    <div
      className={cn(
        'fixed inset-0 z-[2000] flex flex-col items-center justify-center bg-background transition-opacity duration-300 ease-in-out',
        show ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      )}
    >
      <div className="flex items-center justify-center gap-4">
        <Leaf className="h-12 w-12 text-primary animate-spin" />
      </div>
      <p className="mt-6 text-xl font-bold text-foreground">
        {displayText}
      </p>
    </div>
  );
}
