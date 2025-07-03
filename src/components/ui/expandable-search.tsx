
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
        'relative flex items-center justify-end transition-[width] duration-500 ease-in-out',
        isExpanded ? 'w-full max-w-[250px]' : 'w-8',
        className
      )}
    >
      <Search
        className={cn(
          'absolute h-4 w-4 text-muted-foreground transition-all duration-300',
          isExpanded ? 'left-2' : 'left-1/2 -translate-x-1/2',
          !isExpanded && 'cursor-pointer hover:text-foreground'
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
          'h-8 rounded-lg bg-background transition-[padding,opacity] duration-300 ease-in-out',
          'focus-visible:ring-1 focus-visible:ring-muted-foreground/70 focus-visible:ring-offset-0',
          isExpanded ? 'w-full pl-8 opacity-100' : 'w-0 pl-0 opacity-0 pointer-events-none'
        )}
      />
    </div>
  );
};
