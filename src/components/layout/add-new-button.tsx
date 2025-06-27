"use client";

import { Plus } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAppContext } from "@/contexts/app-context";

export function AddNewButton() {
  const { addNewButtonText, isDetailView } = useAppContext();
  // This is a placeholder for a dropdown menu or dialog
  const handleClick = () => {
    console.log("Add New clicked with context:", addNewButtonText);
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          onClick={handleClick}
          aria-label={addNewButtonText}
          className={cn(
            "group/add-new mb-4 flex h-12 w-full shrink-0 items-center gap-2 rounded-lg bg-primary text-lg font-semibold text-primary-foreground transition-all duration-300 ease-in-out hover:bg-primary/90 md:h-12",
            isDetailView
              ? "justify-start px-4"
              : "justify-center group-hover:justify-start group-hover:px-4"
          )}
        >
          <Plus className="h-5 w-5 shrink-0 transition-transform group-hover/add-new:rotate-90" />
          <span
            className={cn(
              "ml-2 whitespace-nowrap text-base font-medium",
              isDetailView
                ? "not-sr-only"
                : "sr-only group-hover:not-sr-only"
            )}
          >
            {addNewButtonText}
          </span>
        </Button>
      </TooltipTrigger>
      <TooltipContent
        side="right"
        className={cn(isDetailView ? "hidden" : "group-hover:hidden")}
      >
        {addNewButtonText}
      </TooltipContent>
    </Tooltip>
  );
}
