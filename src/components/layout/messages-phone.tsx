
'use client';

import { useState, useEffect, useRef } from 'react';
import { X, Users, Megaphone, LifeBuoy, MessagesSquare, Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';

const IDLE_TIMEOUT_MS = 15000; // 15 seconds
const CLOSE_DELAY_MS = 5000;  // 5 seconds after idle

interface MessagesPhoneProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Mock data
const mockUsers = [
  { id: 'user2', name: 'Jane Doe', email: 'jane.d@sunridge.pro', status: 'online' },
  { id: 'user3', name: 'John Smith', email: 'john.s@sunridge.pro', status: 'offline' },
  { id: 'user4', name: null, email: 'new.user@sunridge.pro', status: 'online' },
  { id: 'user5', name: 'Samantha Green', email: 'sam.g@sunridge.pro', status: 'offline' },
];
const mockGroups = [
  { id: 'group1', name: 'Dairy Team', members: 3, lastMessage: 'Meeting at 2pm.'},
  { id: 'group2', name: 'Harvest Crew', members: 8, lastMessage: 'North field is ready.'},
];
const supportContact = { id: 'support', name: 'Sunridge Support', email: 'support@sunridge.pro', status: 'online' };

export function MessagesPhone({ open, onOpenChange }: MessagesPhoneProps) {
  const [isIdle, setIsIdle] = useState(false);
  const idleTimerRef = useRef<NodeJS.Timeout>();
  const closeTimerRef = useRef<NodeJS.Timeout>();
  const phoneRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();
  const headerTitle = user?.displayName || user?.email || "Messages";

  // Idle timer logic remains the same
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
      handleActivity();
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
      <div
        ref={phoneRef}
        data-idle={isIdle}
        className={cn(
          'fixed bottom-4 right-4 z-50 flex h-[calc(100vh-10rem)] max-h-[618px] w-[16.15rem] flex-col rounded-2xl border border-white/10 bg-card/60 shadow-2xl backdrop-blur-xl transition-all duration-500 ease-in-out',
          'data-[idle=true]:opacity-50 data-[idle=true]:pointer-events-none',
          open ? 'translate-x-0 opacity-100' : 'translate-x-[120%] opacity-0 pointer-events-none'
        )}
      >
        <div className="absolute left-1/2 top-4 h-3 w-3 -translate-x-1/2 rounded-full bg-black/50 border border-white/10"></div>
        
        <header className="flex h-16 flex-shrink-0 items-center justify-between border-b border-white/10 px-6 pt-2">
          <h3 className="font-headline text-lg font-bold truncate">{headerTitle}</h3>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => onOpenChange(false)}>
            <X className="h-5 w-5" />
            <span className="sr-only">Close Messages</span>
          </Button>
        </header>

        <main className="flex-1 flex flex-col overflow-hidden">
          <TooltipProvider>
            <Tabs defaultValue="chats" className="flex-1 flex flex-col">
              <TabsList className="grid w-full grid-cols-4 m-2 h-auto p-1 bg-muted/50">
                <Tooltip><TooltipTrigger asChild><TabsTrigger value="chats" className="p-2"><MessagesSquare /></TabsTrigger></TooltipTrigger><TooltipContent side="bottom"><p>Chats</p></TooltipContent></Tooltip>
                <Tooltip><TooltipTrigger asChild><TabsTrigger value="groups" className="p-2"><Users /></TabsTrigger></TooltipTrigger><TooltipContent side="bottom"><p>Groups</p></TooltipContent></Tooltip>
                <Tooltip><TooltipTrigger asChild><TabsTrigger value="broadcast" className="p-2"><Megaphone /></TabsTrigger></TooltipTrigger><TooltipContent side="bottom"><p>Broadcast</p></TooltipContent></Tooltip>
                <Tooltip><TooltipTrigger asChild><TabsTrigger value="support" className="p-2"><LifeBuoy /></TabsTrigger></TooltipTrigger><TooltipContent side="bottom"><p>Support</p></TooltipContent></Tooltip>
              </TabsList>

              <div className="flex-1 overflow-y-auto">
                <TabsContent value="chats" className="mt-0 p-2 space-y-1">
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
                      <div className="flex-1 overflow-hidden">
                        <p className="font-semibold truncate text-sm">{chatUser.name || chatUser.email}</p>
                        <p className="text-xs text-muted-foreground">{chatUser.status === 'online' ? 'Active now' : 'Offline'}</p>
                      </div>
                    </button>
                  ))}
                </TabsContent>
                
                <TabsContent value="groups" className="mt-0 p-2 space-y-1">
                   {mockGroups.map(group => (
                      <button key={group.id} className="w-full flex items-center gap-3 text-left p-2 rounded-lg hover:bg-muted/50 transition-colors">
                         <div className="relative">
                              <Avatar className="h-10 w-10">
                                  <AvatarFallback>{group.name.charAt(0).toUpperCase()}</AvatarFallback>
                              </Avatar>
                          </div>
                          <div className="flex-1 overflow-hidden">
                              <p className="font-semibold truncate text-sm">{group.name}</p>
                              <p className="text-xs text-muted-foreground truncate">{group.lastMessage}</p>
                          </div>
                      </button>
                   ))}
                </TabsContent>

                <TabsContent value="broadcast" className="mt-0 p-4 h-full flex flex-col">
                  <div className="text-center mb-4">
                     <h4 className="font-semibold text-sm">Broadcast Message</h4>
                     <p className="text-xs text-muted-foreground">Send a message to all active users.</p>
                  </div>
                  <Textarea className="flex-1 bg-muted/50 border-white/10" placeholder="Type your broadcast message here..." />
                  <Button className="mt-2 w-full"><Send className="mr-2 h-4 w-4" />Send Broadcast</Button>
                </TabsContent>

                <TabsContent value="support" className="mt-0 p-4 h-full flex flex-col items-center justify-center text-center">
                    <Avatar className="h-20 w-20 mb-4 border-4 border-primary/50">
                        <AvatarFallback className="text-3xl"><LifeBuoy /></AvatarFallback>
                    </Avatar>
                    <h4 className="font-bold text-lg">{supportContact.name}</h4>
                    <p className="text-sm text-muted-foreground">{supportContact.email}</p>
                    <p className="text-xs text-green-500 mt-1">Online</p>
                    <Button className="mt-6 w-full">Start Chat</Button>
                </TabsContent>
              </div>
            </Tabs>
          </TooltipProvider>
        </main>
        
        <footer className="h-8 w-full flex-shrink-0">
          <div className="mx-auto mt-2.5 h-1 w-28 rounded-full bg-foreground/30"></div>
        </footer>
      </div>
    </>
  );
}
