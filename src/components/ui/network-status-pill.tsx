
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Cloud, Wifi, WifiOff, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { ExpandableSearch } from './expandable-search';

interface NetworkStatusPillProps {
  onSearch?: (query: string) => void;
  className?: string;
  placeholder?: string;
}

type NetworkStatus = {
  text: 'Fast' | 'Moderate' | 'Slow' | 'Offline' | 'Online';
  Icon: React.ElementType;
  color: string;
  details: string;
};

export function NetworkStatusPill({ onSearch, className, placeholder }: NetworkStatusPillProps) {
  const [isSyncing, setIsSyncing] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [networkStatus, setNetworkStatus] = useState<NetworkStatus>({
    text: 'Online',
    Icon: Wifi,
    color: 'text-green-500',
    details: 'Connection status not available.',
  });

  useEffect(() => {
    const updateStatus = () => {
      if (!navigator.onLine) {
        setNetworkStatus({
          text: 'Offline',
          Icon: WifiOff,
          color: 'text-destructive',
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
          details: 'Connection status is stable.',
        });
        return;
      }

      const { effectiveType, downlink = 0, rtt = 0 } = connection;
      let text: NetworkStatus['text'] = 'Fast';
      let color = 'text-green-500';

      if (downlink < 1.5 || rtt > 500 || effectiveType === '2g') {
        text = 'Slow';
        color = 'text-yellow-500';
      } else if (downlink < 5 || rtt > 200 || effectiveType === '3g') {
        text = 'Moderate';
        color = 'text-yellow-500';
      }

      setNetworkStatus({
        text,
        Icon: Wifi,
        color,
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
    if (!navigator.onLine) return;
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
    }, 2000); // Simulate sync duration
  };

  const { Icon, text, color, details } = networkStatus;

  return (
    <TooltipProvider>
      <div
        className={cn(
          'relative flex h-10 items-center justify-center rounded-full bg-muted/60 p-1 pl-2.5 shadow-md backdrop-blur-sm transition-all duration-300 ease-in-out',
          isSearchExpanded ? 'bg-background' : 'hover:bg-muted',
          className
        )}
      >
        <div
          className={cn(
            'flex items-center gap-1.5 transition-all duration-300',
            isSearchExpanded ? 'w-0 opacity-0' : 'w-auto opacity-100'
          )}
        >
          {/* Sync Button */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0"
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

        {/* Search Bar */}
        <ExpandableSearch
          onSearchChange={onSearch}
          placeholder={placeholder}
          onExpandChange={setIsSearchExpanded}
        />
      </div>
    </TooltipProvider>
  );
}
