
'use client';

import { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const IDLE_TIMEOUT_MS = 15000; // 15 seconds
const CLOSE_DELAY_MS = 5000;  // 5 seconds after idle

interface MessagesPhoneProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Mock data for other users. In a real app, this would come from a presence system.
const mockUsers = [
  { id: 'user2', name: 'Jane Doe', email: 'jane.d@sunridge.pro', status: 'online' },
  { id: 'user3', name: 'John Smith', email: 'john.s@sunridge.pro', status: 'offline' },
  { id: 'user4', name: null, email: 'new.user@sunridge.pro', status: 'online' },
  { id: 'user5', name: 'Samantha Green', email: 'sam.g@sunridge.pro', status: 'offline' },
];

export function MessagesPhone({ open, onOpenChange }: MessagesPhoneProps) {
  const [isIdle, setIsIdle] = useState(false);
  const idleTimerRef = useRef<NodeJS.Timeout>();
  const closeTimerRef = useRef<NodeJS.Timeout>();
  const phoneRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();
  const headerTitle = user?.displayName || user?.email || "Messages";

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
        {/* Phone component: No overlay, to allow interaction with main content */}
        <div
            ref={phoneRef}
            data-idle={isIdle}
            className={cn(
                'fixed bottom-4 right-4 z-50 flex h-[calc(100vh-10rem)] max-h-[618px] w-[16.15rem] flex-col rounded-2xl border border-white/10 bg-card/60 shadow-2xl backdrop-blur-xl transition-all duration-500 ease-in-out',
                'data-[idle=true]:opacity-50 data-[idle=true]:pointer-events-none',
                open ? 'translate-x-0 opacity-100' : 'translate-x-[120%] opacity-0 pointer-events-none'
            )}
        >
            {/* Camera Punch-hole */}
            <div className="absolute left-1/2 top-4 h-3 w-3 -translate-x-1/2 rounded-full bg-black/50 border border-white/10"></div>
            
            <header className="flex h-16 flex-shrink-0 items-center justify-between border-b border-white/10 px-6 pt-2">
                <h3 className="font-headline text-lg font-bold truncate">{headerTitle}</h3>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => onOpenChange(false)}>
                    <X className="h-5 w-5" />
                    <span className="sr-only">Close Messages</span>
                </Button>
            </header>

            <main className="flex-1 overflow-y-auto">
                <div className="p-4 space-y-1">
                    {mockUsers.map(chatUser => (
                        <button key={chatUser.id} className="w-full flex items-center gap-3 text-left p-2 rounded-lg hover:bg-muted/50 transition-colors">
                            <div className="relative">
                                <Avatar className="h-10 w-10">
                                    <AvatarImage src={`https://placehold.co/100x100.png`} alt={chatUser.name || chatUser.email} data-ai-hint="person" />
                                    <AvatarFallback>{(chatUser.name || chatUser.email).charAt(0).toUpperCase()}</AvatarFallback>
                                </Avatar>
                                {chatUser.status === 'online' && (
                                    <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-card" />
                                )}
                            </div>
                            <div className="flex-1">
                                <p className="font-semibold truncate text-sm">{chatUser.name || chatUser.email}</p>
                                <p className="text-xs text-muted-foreground">{chatUser.status === 'online' ? 'Active now' : 'Offline'}</p>
                            </div>
                        </button>
                    ))}
                </div>
            </main>

             <footer className="h-8 w-full flex-shrink-0">
                <div className="mx-auto mt-2.5 h-1 w-28 rounded-full bg-foreground/30"></div>
            </footer>
        </div>
    </>
  );
}
