// src/components/layout/loading-screen.tsx
'use client';

import { Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

interface LoadingScreenProps {
  show?: boolean;
  message?: string;
}

const helpfulTips = [
    "This may take a moment on slower connections.",
    "Preparing your farm management dashboard...",
    "Securing your session, please wait.",
    "Tip: Use the search bar in the header for quick access.",
];

export function LoadingScreen({ show = true, message }: LoadingScreenProps) {
  const [tip, setTip] = useState('');

  useEffect(() => {
    let tipTimer: NodeJS.Timeout | undefined;
    let interval: NodeJS.Timeout | undefined;

    if (show) {
      // Show the first tip after 3 seconds
      tipTimer = setTimeout(() => {
        let currentIndex = 0;
        setTip(helpfulTips[currentIndex]);

        // Cycle through tips every 5 seconds thereafter
        interval = setInterval(() => {
          currentIndex = (currentIndex + 1) % helpfulTips.length;
          setTip(helpfulTips[currentIndex]);
        }, 5000);

      }, 3000);
    }

    // Cleanup timers on unmount or when `show` becomes false
    return () => {
      if (tipTimer) clearTimeout(tipTimer);
      if (interval) clearInterval(interval);
      setTip(''); // Reset tip when loading is done
    };
  }, [show]);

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
      {tip && (
        <p key={tip} className="mt-4 text-sm text-muted-foreground animate-bounce-in">
          {tip}
        </p>
      )}
    </div>
  );
}
