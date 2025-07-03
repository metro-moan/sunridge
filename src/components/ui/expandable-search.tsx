
'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';

interface ExpandableSearchProps {
  onSearchChange?: (query: string) => void;
  className?: string;
  placeholder?: string;
  onExpandChange?: (isExpanded: boolean) => void;
}

export const ExpandableSearch: React.FC<ExpandableSearchProps> = ({
  onSearchChange,
  className,
  placeholder = 'Search...',
  onExpandChange,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onExpandChange?.(isExpanded);
  }, [isExpanded, onExpandChange]);
  
  const handleFocus = () => {
    setIsExpanded(true);
  };

  const handleBlur = () => {
    if (query.trim() === '') {
      setIsExpanded(false);
    }
  };

  const handleSearchIconClick = () => {
    setIsExpanded(true);
    inputRef.current?.focus();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    onSearchChange?.(e.target.value);
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative flex items-center justify-start',
        className
      )}
    >
      <Search
        className={cn(
          'absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground z-10 transition-colors',
          !isExpanded && 'cursor-pointer',
          isExpanded && 'text-primary'
        )}
        onClick={!isExpanded ? handleSearchIconClick : undefined}
      />
      <Input
        ref={inputRef}
        type="search"
        placeholder={placeholder}
        value={query}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className={cn(
          'h-8 rounded-lg bg-background pl-8 transition-[width] duration-300 ease-in-out',
          'focus-visible:ring-1 focus-visible:ring-muted-foreground/70 focus-visible:ring-offset-0',
          isExpanded ? 'w-[250px]' : 'w-8 p-0 border-transparent focus-visible:ring-transparent'
        )}
      />
    </div>
  );
};
