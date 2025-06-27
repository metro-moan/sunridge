import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function singularize(name: string): string {
  if (!name) return '';

  const lowerCaseName = name.toLowerCase();
  
  if (lowerCaseName.endsWith('ies')) {
    return name.slice(0, -3) + 'y';
  }
  if (lowerCaseName.endsWith('s') && !lowerCaseName.endsWith('ss')) {
    return name.slice(0, -1);
  }
  
  return name;
}
