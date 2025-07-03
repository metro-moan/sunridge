
'use client';

import { useState, useEffect, useRef } from 'react';
import { X, Users, Megaphone, LifeBuoy, MessagesSquare, Send, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '../ui/scroll-area';

const IDLE_TIMEOUT_MS = 15000; // 15 seconds
const CLOSE_DELAY_MS = 5000;  // 5 seconds after idle

interface MessagesPhoneProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// --- Mock Data ---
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

const mockMessages = [
    { id: 'msg1', sender: 'other', text: 'Hey, how are things going with the north field irrigation setup?', time: '10:30 AM' },
    { id: 'msg2', sender: 'me', text: 'Pretty good! Just wrapping up the last of the component tests now. Should be fully online by EOD.', time: '10:31 AM' },
    { id: 'msg3', sender: 'other', text: 'Excellent news. Let me know if you need any extra hands.', time: '10:32 AM' },
    { id: 'msg4', sender: 'me', text: 'Will do. Thanks!', time: '10:32 AM' },
];

// --- Chat View Sub-component ---
const ChatView = ({ chatUser, onBack, currentUser }: { chatUser: any, onBack: () => void, currentUser: any }) => {
    return (
        <div className="flex flex-col h-full">
            <header className="flex-shrink-0 flex items-center gap-3 px-3 h-16 border-b border-white/10">
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={onBack}>
                    <ArrowLeft className="h-5 w-5" />
                </Button>
                 <Avatar className="h-9 w-9">
                    <AvatarImage src={`https://placehold.co/100x100.png`} alt={chatUser.name || chatUser.email} data-ai-hint="person" />
                    <AvatarFallback>{(chatUser.name || chatUser.email).charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex-1 overflow-hidden">
                    <p className="font-semibold truncate text-sm">{chatUser.name || chatUser.email}</p>
                    <p className="text-xs text-muted-foreground">{chatUser.status === 'online' ? 'Active now' : 'Offline'}</p>
                </div>
            </header>
            <ScrollArea className="flex-1 p-3">
                <div className="space-y-4">
                    {mockMessages.map(msg => (
                        <div key={msg.id} className={cn("flex items-end gap-2", msg.sender === 'me' ? 'justify-end' : 'justify-start')}>
                            {msg.sender === 'other' && (
                                <Avatar className="h-6 w-6">
                                    <AvatarImage src={`https://placehold.co/100x100.png`} alt={chatUser.name} data-ai-hint="person" />
                                    <AvatarFallback>{(chatUser.name || chatUser.email).charAt(0).toUpperCase()}</AvatarFallback>
                                </Avatar>
                            )}
                            <div className={cn(
                                "max-w-[75%] rounded-lg px-3 py-2 text-sm",
                                msg.sender === 'me' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                            )}>
                                <p>{msg.text}</p>
                            </div>
                             {msg.sender === 'me' && (
                                <Avatar className="h-6 w-6">
                                    <AvatarImage src={currentUser?.photoURL || `https://placehold.co/100x100.png`} alt={currentUser?.displayName || 'User'} data-ai-hint="person"/>
                                    <AvatarFallback>{(currentUser?.displayName || 'U').charAt(0).toUpperCase()}</AvatarFallback>
                                </Avatar>
                            )}
                        </div>
                    ))}
                </div>
            </ScrollArea>
            <div className="flex-shrink-0 p-3 border-t border-white/10 bg-card">
                 <div className="relative flex items-center">
                    <Textarea placeholder="Type a message..." className="pr-12 text-sm" rows={1} />
                    <Button type="submit" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                        <Send className="h-4 w-4" />
                        <span className="sr-only">Send</span>
                    </Button>
                </div>
            </div>
        </div>
    );
};


export function MessagesPhone({ open, onOpenChange }: MessagesPhoneProps) {
  const [isIdle, setIsIdle] = useState(false);
  const idleTimerRef = useRef<NodeJS.Timeout>();
  const closeTimerRef = useRef<NodeJS.Timeout>();
  const phoneRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();
  const headerTitle = user?.displayName || user?.email || "Messages";
  
  const [view, setView] = useState<'list' | 'chat'>('list');
  const [selectedChat, setSelectedChat] = useState<any | null>(null);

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
        if (open) startIdleTimer();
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
  
  // Reset view when phone is closed
  useEffect(() => {
    if (!open) {
        setTimeout(() => {
            setView('list');
            setSelectedChat(null);
        }, 300); // Delay to allow close animation
    }
  }, [open]);

  const handleSelectChat = (chatUser: any) => {
    setSelectedChat(chatUser);
    setView('chat');
  };

  const handleBack = () => {
    setView('list');
    setSelectedChat(null);
  };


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
        {/* Punch-hole container */}
        <div className="flex-shrink-0 h-8 flex justify-center items-center relative">
          <div className="h-3 w-3 rounded-full bg-black/50 border border-white/10"></div>
        </div>
        
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-h-0">
          {view === 'chat' && selectedChat ? (
              <ChatView chatUser={selectedChat} onBack={handleBack} currentUser={user} />
          ) : (
              <div className="flex-1 flex flex-col min-h-0">
                  <header className="flex h-16 flex-shrink-0 items-center justify-between border-b border-white/10 px-6">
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

                      <ScrollArea className="flex-1">
                          <TabsContent value="chats" className="mt-0 p-2 space-y-1">
                          {mockUsers.map(chatUser => (
                              <button key={chatUser.id} className="w-full flex items-center gap-3 text-left p-2 rounded-lg hover:bg-muted/50 transition-colors" onClick={() => handleSelectChat(chatUser)}>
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
                      </ScrollArea>
                      </Tabs>
                  </TooltipProvider>
                  </main>
              </div>
          )}
        </div>
        
        <footer className="h-8 w-full flex-shrink-0">
          <div className="mx-auto mt-2.5 h-1 w-28 rounded-full bg-foreground/30"></div>
        </footer>
      </div>
    </>
  );
}
