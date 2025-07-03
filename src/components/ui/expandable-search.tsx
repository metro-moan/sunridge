'use client';

import React, { useState, useRef, useEffect } from 'react';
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
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFocus = () => {
    setIsExpanded(true);
  };

  const handleBlur = () => {
    if (!query.trim()) {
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
  
  // Collapse on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        if (!query.trim()) {
            setIsExpanded(false);
        }
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [containerRef, query]);


  return (
    <div
      ref={containerRef}
      className={cn(
        'relative flex items-center justify-end transition-all duration-300 ease-in-out',
        isExpanded ? 'w-full max-w-sm' : 'w-10',
        className
      )}
    >
      <Search
        className={cn(
          'absolute h-5 w-5 text-muted-foreground transition-colors duration-300',
           isExpanded ? 'left-3' : 'left-1/2 -translate-x-1/2',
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
          'h-10 rounded-lg bg-background transition-all duration-300 ease-in-out',
          isExpanded ? 'w-full pl-10 opacity-100' : 'w-0 pl-0 opacity-0 pointer-events-none'
        )}
      />
    </div>
  );
};
