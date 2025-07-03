
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Cloud, Wifi, WifiOff, Loader2, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Input } from '@/components/ui/input';

interface NetworkStatusPillProps {
  onSearch?: (query: string) => void;
  className?: string;
  placeholder?: string;
}

type NetworkStatusType = {
  text: 'Fast' | 'Moderate' | 'Slow' | 'Offline' | 'Online';
  Icon: React.ElementType;
  color: string;
  ringColorClass: string; // This will hold the ring color class
  details: string;
};

export function NetworkStatusPill({ onSearch, className, placeholder = 'Search...' }: NetworkStatusPillProps) {
  const [isSyncing, setIsSyncing] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'success' | 'error'>('idle');
  
  const [networkStatus, setNetworkStatus] = useState<NetworkStatusType>({
    text: 'Online',
    Icon: Wifi,
    color: 'text-green-500',
    ringColorClass: 'focus-visible:ring-green-500',
    details: 'Connection status not available.',
  });

  useEffect(() => {
    const updateStatus = () => {
      if (typeof navigator === 'undefined') return;

      if (!navigator.onLine) {
        setNetworkStatus({
          text: 'Offline',
          Icon: WifiOff,
          color: 'text-destructive',
          ringColorClass: 'focus-visible:ring-destructive',
          details: 'Your device is currently offline.',
        });
        return;
      }

      const connection = (navigator as any).connection;
      if (!connection) {
        setNetworkStatus({
          text: 'Online',
          Icon: Wifi,
          color: 'text-green-500',
          ringColorClass: 'focus-visible:ring-green-500',
          details: 'Connection status is stable.',
        });
        return;
      }

      const { effectiveType, downlink = 0, rtt = 0 } = connection;
      let text: NetworkStatusType['text'] = 'Fast';
      let color = 'text-green-500';
      let ringColorClass = 'focus-visible:ring-green-500';

      if (downlink < 1.5 || rtt > 500 || effectiveType === '2g') {
        text = 'Slow';
        color = 'text-yellow-500';
        ringColorClass = 'focus-visible:ring-yellow-500';
      } else if (downlink < 5 || rtt > 200 || effectiveType === '3g') {
        text = 'Moderate';
        color = 'text-yellow-500';
        ringColorClass = 'focus-visible:ring-yellow-500';
      }

      setNetworkStatus({
        text,
        Icon: Wifi,
        color,
        ringColorClass,
        details: `Speed: ${text} | Downlink: ${downlink} Mbps | RTT: ${rtt} ms`,
      });
    };

    updateStatus();

    window.addEventListener('online', updateStatus);
    window.addEventListener('offline', updateStatus);
    const connection = (navigator as any).connection;
    if (connection) {
      connection.addEventListener('change', updateStatus);
    }

    return () => {
      window.removeEventListener('online', updateStatus);
      window.removeEventListener('offline', updateStatus);
      if (connection) {
        connection.removeEventListener('change', updateStatus);
      }
    };
  }, []);

  const handleSync = () => {
    if (isSyncing) return;

    if (networkStatus.text === 'Offline') {
      setSyncStatus('error');
      setTimeout(() => setSyncStatus('idle'), 10000); // Reset after animation
      return;
    }

    setIsSyncing(true);
    setSyncStatus('idle'); // Reset any previous glow

    // Simulate sync success
    setTimeout(() => {
      setIsSyncing(false);
      setSyncStatus('success');
      setTimeout(() => setSyncStatus('idle'), 10000); // Reset after animation
    }, 1000); // Simulate sync duration
  };

  const handleSearchIconClick = () => {
    setIsSearchExpanded(prev => !prev);
  };
  
  useEffect(() => {
    if (isSearchExpanded) {
        inputRef.current?.focus();
    } else {
        inputRef.current?.blur();
        setQuery(''); // Clear query when collapsing
        onSearch?.(''); // Propagate cleared query
    }
  }, [isSearchExpanded, onSearch]);

  const handleBlur = () => {
    if (query.trim() === '') {
      setIsSearchExpanded(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    onSearch?.(e.target.value);
  };

  const { Icon, text, color, details, ringColorClass } = networkStatus;

  return (
    <TooltipProvider>
      <div
        className={cn(
          'relative flex h-10 items-center rounded-full bg-muted/60 p-1 shadow-md backdrop-blur-sm transition-[width] duration-300 ease-in-out',
          isSearchExpanded ? 'w-[300px]' : 'w-auto',
           {
            'animate-glow-green': syncStatus === 'success',
            'animate-glow-red': syncStatus === 'error',
          },
          className
        )}
      >
        <div className={cn('flex flex-1 items-center h-full', isSearchExpanded && 'w-full')}>
            <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0 rounded-full"
                onClick={handleSearchIconClick}
            >
                <Search className="h-4 w-4" />
            </Button>
            <Input
                ref={inputRef}
                type="search"
                placeholder={isSearchExpanded ? placeholder : ''}
                value={query}
                onChange={handleChange}
                onBlur={handleBlur}
                className={cn(
                  'h-full flex-1 bg-transparent border-0 text-base placeholder:text-muted-foreground',
                  'p-0 rounded-full focus:outline-none focus-visible:ring-1',
                  ringColorClass, // Using the dynamic class here
                  'transition-all duration-300 ease-in-out',
                  isSearchExpanded ? 'w-full opacity-100 pl-2' : 'w-0 p-0 opacity-0'
                )}
            />
        </div>

        <div
          className={cn(
            'flex shrink-0 items-center gap-1.5',
            isSearchExpanded && 'hidden'
          )}
        >
          {/* Sync Button */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0 rounded-full"
                onClick={handleSync}
                disabled={isSyncing || text === 'Offline'}
              >
                {isSyncing ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Cloud className="h-4 w-4" />
                )}
                <span className="sr-only">Sync Data</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>{isSyncing ? 'Syncing...' : 'Sync Data'}</TooltipContent>
          </Tooltip>

          {/* Network Status */}
          <Tooltip>
            <TooltipTrigger asChild>
              <div
                className={cn(
                  'flex cursor-default items-center gap-1 rounded-full px-2 py-1 text-xs font-medium',
                  color
                )}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{text}</span>
              </div>
            </TooltipTrigger>
            <TooltipContent>{details}</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </TooltipProvider>
  );
}
