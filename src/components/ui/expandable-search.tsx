
'use client';

import React, { useState, useRef } from 'react';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';

interface ExpandableSearchProps {
  onSearchChange?: (query: string) => void;
  className?: string;
  placeholder?: string;
}

export const ExpandableSearch: React.FC<ExpandableSearchProps> = ({
  onSearchChange,
  className,
  placeholder = 'Search...',
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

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
    if (onSearchChange) {
      onSearchChange(e.target.value);
    }
  };

  return (
    <div
      className={cn(
        'relative flex items-center',
        className
      )}
    >
      <Search
        className={cn(
          'absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground z-10',
          !isExpanded && 'cursor-pointer'
        )}
        onClick={!isExpanded ? handleSearchIconClick : undefined}
      />
      <Input
        ref={inputRef}
        type="search"
        placeholder={isExpanded ? placeholder : ''}
        value={query}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className={cn(
          'h-8 rounded-lg bg-background pl-8 transition-[width] duration-300 ease-in-out',
          'focus-visible:ring-1 focus-visible:ring-muted-foreground/70 focus-visible:ring-offset-0',
          isExpanded ? 'w-[250px]' : 'w-8 pr-0',
           !isExpanded && 'cursor-pointer'
        )}
      />
    </div>
  );
};
