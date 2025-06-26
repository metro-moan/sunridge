"use client";

import { Plus } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function AddNewButton() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // This is a placeholder for a dropdown menu or dialog
  const handleClick = () => {
    console.log("Add New clicked");
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          onClick={handleClick}
          aria-label="Add New"
          className={cn(
            "group/add-new mb-2 flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground transition-all duration-300 ease-in-out hover:bg-primary/90 group-hover:w-full group-hover:justify-start group-hover:rounded-lg group-hover:pl-3 md:h-8 md:w-8"
          )}
        >
          <Plus className="h-4 w-4 shrink-0 transition-transform group-hover/add-new:rotate-90" />
          {isClient && (
            <span className="ml-2 hidden whitespace-nowrap text-sm font-medium group-hover:inline">
              Add New
            </span>
          )}
          <span className="sr-only group-hover:hidden">Add New</span>
        </Button>
      </TooltipTrigger>
      <TooltipContent side="right" className="group-hover:hidden">
        Add New
      </TooltipContent>
    </Tooltip>
  );
}
