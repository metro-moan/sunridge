
'use client';

import { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const IDLE_TIMEOUT_MS = 15000; // 15 seconds
const CLOSE_DELAY_MS = 5000;  // 5 seconds after idle

interface MessagesPhoneProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MessagesPhone({ open, onOpenChange }: MessagesPhoneProps) {
  const [isIdle, setIsIdle] = useState(false);
  const idleTimerRef = useRef<NodeJS.Timeout>();
  const closeTimerRef = useRef<NodeJS.Timeout>();
  const phoneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const startIdleTimer = () => {
      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(() => {
        setIsIdle(true);
        startCloseTimer();
      }, IDLE_TIMEOUT_MS);
    };

    const startCloseTimer = () => {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = setTimeout(() => {
        onOpenChange(false);
      }, CLOSE_DELAY_MS);
    };

    const handleActivity = () => {
        setIsIdle(false);
        clearTimeout(idleTimerRef.current);
        clearTimeout(closeTimerRef.current);
        startIdleTimer();
    };

    if (open) {
      handleActivity(); // Initial start
      const currentPhoneRef = phoneRef.current;
      currentPhoneRef?.addEventListener('mousemove', handleActivity);
      currentPhoneRef?.addEventListener('mousedown', handleActivity);
      document.addEventListener('keydown', handleActivity);

      return () => {
        currentPhoneRef?.removeEventListener('mousemove', handleActivity);
        currentPhoneRef?.removeEventListener('mousedown', handleActivity);
        document.removeEventListener('keydown', handleActivity);
        clearTimeout(idleTimerRef.current);
        clearTimeout(closeTimerRef.current);
      };
    } else {
        setIsIdle(false);
    }
  }, [open, onOpenChange]);

  return (
    <>
        {/* Overlay */}
        <div
            className={cn(
                "fixed inset-0 z-40 bg-black/20 transition-opacity",
                open ? "opacity-100" : "opacity-0 pointer-events-none"
            )}
            onClick={() => onOpenChange(false)}
        />
        
        {/* Phone component */}
        <div
            ref={phoneRef}
            data-idle={isIdle}
            className={cn(
                'fixed top-1/2 right-8 -translate-y-1/2 z-50 flex h-[calc(100vh-4rem)] max-h-[700px] w-[20rem] flex-col rounded-[2.5rem] border border-white/10 bg-card/60 shadow-2xl backdrop-blur-xl transition-all duration-500 ease-in-out',
                'data-[idle=true]:opacity-50',
                open ? 'translate-x-0 opacity-100' : 'translate-x-[120%] opacity-0'
            )}
        >
            {/* Camera Punch-hole */}
            <div className="absolute left-1/2 top-4 h-3 w-3 -translate-x-1/2 rounded-full bg-black/50 border border-white/10"></div>
            
            <header className="flex h-16 flex-shrink-0 items-center justify-between border-b border-white/10 px-6 pt-2">
                <h3 className="font-headline text-lg font-bold">Messages</h3>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => onOpenChange(false)}>
                    <X className="h-5 w-5" />
                    <span className="sr-only">Close Messages</span>
                </Button>
            </header>

            <main className="flex-1 overflow-y-auto p-6">
                <div className="flex h-full items-center justify-center text-center">
                    <p className="text-sm text-muted-foreground">Your messages will appear here.</p>
                </div>
            </main>

             <footer className="h-8 w-full flex-shrink-0">
                <div className="mx-auto mt-2.5 h-1 w-28 rounded-full bg-foreground/30"></div>
            </footer>
        </div>
    </>
  );
}
