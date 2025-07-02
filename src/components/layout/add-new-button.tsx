
"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAppState } from "@/contexts/app-context"; // Updated hook
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function AddNewButton() {
  // This component now only consumes the state, so it will re-render when the text changes.
  const { addNewButtonText, isOverviewPage } = useAppState(); 
  
  const handleClick = () => {
    // This is a placeholder for the actual "Add New" functionality.
    // In a real application, this would open a dialog or navigate to a creation page.
    console.log("Add New clicked with context:", addNewButtonText);
  };

  return (
    <TooltipProvider delayDuration={0}>
        <div 
            className={cn(
                "fixed left-2 top-[4.75rem] z-30",
                "transition-all duration-300 ease-in-out"
            )}
        >
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        onClick={handleClick}
                        aria-label={addNewButtonText}
                        className={cn(
                            "group/add-new flex h-12 shrink-0 items-center justify-start gap-2 rounded-lg bg-primary/80 backdrop-blur-sm text-lg font-semibold text-primary-foreground hover:bg-primary/90",
                            isOverviewPage ? "w-48 px-4" : "w-12",
                            "transition-all duration-300 ease-in-out"
                        )}
                    >
                        <Plus className="h-5 w-5 shrink-0 transition-transform group-hover/add-new:rotate-90" />
                        <span
                            className={cn(
                                "ml-2 whitespace-nowrap text-base font-medium truncate",
                                "transition-opacity duration-200 ease-in-out",
                                isOverviewPage ? "opacity-100 delay-200" : "opacity-0"
                            )}
                        >
                            {addNewButtonText}
                        </span>
                    </Button>
                </TooltipTrigger>
                <TooltipContent side="right" className={cn(isOverviewPage && "hidden")}>
                    {addNewButtonText}
                </TooltipContent>
            </Tooltip>
        </div>
    </TooltipProvider>
  );
}
