
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Settings,
  Trash2,
} from "lucide-react";
import React from "react";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { NavItem } from "@/lib/data";
import { navItems } from "@/lib/data";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Button } from "../ui/button";

const SidebarLink = ({ item }: { item: NavItem }) => {
  const pathname = usePathname();
  const isActive = pathname === item.href;
  
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link
          href={item.href}
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground group-hover:w-full group-hover:justify-start group-hover:pl-3 md:h-8 md:w-8",
            isActive && "bg-accent text-accent-foreground"
          )}
        >
          <item.icon className="h-5 w-5 shrink-0" />
          <span className="ml-4 hidden whitespace-nowrap group-hover:inline">
            {item.label}
          </span>
          <span className="sr-only group-hover:hidden">{item.label}</span>
        </Link>
      </TooltipTrigger>
      <TooltipContent side="right" className="group-hover:hidden">
        {item.label}
      </TooltipContent>
    </Tooltip>
  );
};

const SidebarCollapsible = ({ item }: { item: NavItem }) => {
  const pathname = usePathname();
  const isActive = item.subItems?.some(sub => pathname === sub.href) || pathname.startsWith(item.href);

  return (
    <Collapsible>
      <Tooltip>
        <TooltipTrigger asChild>
            <CollapsibleTrigger asChild>
                <Button variant="ghost" className={cn("flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground group-hover:w-full group-hover:justify-start group-hover:pl-3 md:h-8 md:w-8 p-0", isActive && "bg-accent text-accent-foreground")}>
                    <item.icon className="h-5 w-5 shrink-0" />
                    <span className="ml-4 hidden whitespace-nowrap group-hover:inline">{item.label}</span>
                    <ChevronDown className="ml-auto mr-2 h-4 w-4 shrink-0 hidden group-hover:inline" />
                    <span className="sr-only group-hover:hidden">{item.label}</span>
                </Button>
            </CollapsibleTrigger>
        </TooltipTrigger>
        <TooltipContent side="right" className="group-hover:hidden">{item.label}</TooltipContent>
      </Tooltip>
      <CollapsibleContent className="hidden group-hover:block pl-8 pt-1 space-y-1">
        {item.subItems?.map(subItem => <SidebarLink key={subItem.label} item={subItem}/>)}
      </CollapsibleContent>
    </Collapsible>
  )
}


export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="group fixed left-0 top-14 z-20 hidden h-[calc(100vh-3.5rem)] w-14 flex-col border-r bg-background/80 backdrop-blur-sm transition-all duration-300 ease-in-out hover:w-56 sm:flex">
      <TooltipProvider delayDuration={0}>
        <nav className="flex flex-col items-stretch gap-4 px-2 sm:py-5">
          {/* Placeholder for the AddNewButton, occupies same space */}
          <div className="h-12 w-full mb-4 shrink-0" />

          {navItems.map((item) => (
            item.subItems 
              ? <SidebarCollapsible key={item.label} item={item} /> 
              : <SidebarLink key={item.label} item={item} />
          ))}
        </nav>
        <nav className="mt-auto flex flex-col items-center gap-4 px-2 sm:py-5">
          <Tooltip>
            <TooltipTrigger asChild>
              <Link
                href="/trash"
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground group-hover:w-full group-hover:justify-start group-hover:pl-3 md:h-8 md:w-8",
                  pathname.startsWith("/trash") &&
                    "bg-accent text-accent-foreground"
                )}
              >
                <Trash2 className="h-5 w-5 shrink-0" />
                <span className="ml-4 hidden whitespace-nowrap group-hover:inline">
                    Trash
                </span>
                <span className="sr-only group-hover:hidden">Trash</span>
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right" className="group-hover:hidden">
              Trash
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Link
                href="/settings"
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground group-hover:w-full group-hover:justify-start group-hover:pl-3 md:h-8 md:w-8",
                  pathname.startsWith("/settings") &&
                    "bg-accent text-accent-foreground"
                )}
              >
                <Settings className="h-5 w-5 shrink-0" />
                <span className="ml-4 hidden whitespace-nowrap group-hover:inline">
                    Settings
                </span>
                <span className="sr-only group-hover:hidden">Settings</span>
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right" className="group-hover:hidden">
              Settings
            </TooltipContent>
          </Tooltip>
        </nav>
      </TooltipProvider>
    </aside>
  );
}
