
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Settings,
  Trash2,
} from "lucide-react";
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/lib/data";
import { navItems } from "@/lib/data";

const SidebarLink = ({ item, onClick }: { item: NavItem, onClick: () => void }) => {
  const pathname = usePathname();
  const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
  
  return (
    <Link
      href={item.href}
      onClick={onClick}
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground group-data-[state=expanded]:w-full group-data-[state=expanded]:justify-start group-data-[state=expanded]:pl-3 md:h-8 md:w-8",
        isActive && "bg-accent text-accent-foreground"
      )}
    >
      <item.icon className="h-5 w-5 shrink-0" />
      <span className="ml-4 hidden whitespace-nowrap group-data-[state=expanded]:inline truncate">
        {item.label}
      </span>
      <span className="sr-only group-data-[state=expanded]:hidden">{item.label}</span>
    </Link>
  );
};

export function Sidebar() {
  const pathname = usePathname();
  const [isExpanded, setIsExpanded] = useState(false);

  const handleLinkClick = () => {
    setIsExpanded(false);
  };

  return (
    <aside 
      className={cn(
          "group fixed left-0 top-14 z-20 hidden h-[calc(100vh-3.5rem)] flex-col bg-background/80 shadow-md backdrop-blur-sm transition-all duration-300 ease-in-out sm:flex",
          isExpanded ? "w-56" : "w-14"
      )}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      data-state={isExpanded ? "expanded" : "collapsed"}
    >
      <nav className="flex flex-col items-stretch gap-4 px-2 sm:py-5">
        {/* Placeholder for the AddNewButton, occupies same space */}
        <div className="h-12 w-full mb-4 shrink-0" />

        {navItems.map((item) => (
          <SidebarLink key={item.label} item={item} onClick={handleLinkClick} />
        ))}
      </nav>
      <nav className="mt-auto flex flex-col items-center gap-4 px-2 sm:py-5">
        <Link
          href="/trash"
          onClick={handleLinkClick}
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground group-data-[state=expanded]:w-full group-data-[state=expanded]:justify-start group-data-[state=expanded]:pl-3 md:h-8 md:w-8",
            pathname.startsWith("/trash") &&
              "bg-accent text-accent-foreground"
          )}
        >
          <Trash2 className="h-5 w-5 shrink-0" />
          <span className="ml-4 hidden whitespace-nowrap group-data-[state=expanded]:inline truncate">
              Trash
          </span>
          <span className="sr-only group-data-[state=expanded]:hidden">Trash</span>
        </Link>
        <Link
          href="/settings"
          onClick={handleLinkClick}
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground group-data-[state=expanded]:w-full group-data-[state=expanded]:justify-start group-data-[state=expanded]:pl-3 md:h-8 md:w-8",
            pathname.startsWith("/settings") &&
              "bg-accent text-accent-foreground"
          )}
        >
          <Settings className="h-5 w-5 shrink-0" />
          <span className="ml-4 hidden whitespace-nowrap group-data-[state=expanded]:inline truncate">
              Settings
          </span>
          <span className="sr-only group-data-[state=expanded]:hidden">Settings</span>
        </Link>
      </nav>
    </aside>
  );
}
