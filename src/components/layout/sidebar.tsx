"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Package,
  Home,
  Tractor,
  MapPin,
  Users,
  LineChart,
  Settings,
  Briefcase,
  Store,
} from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { AddNewButton } from "./add-new-button";

const navItems = [
  { href: "/dashboard", icon: Home, label: "Dashboard" },
  { href: "/ventures", icon: Briefcase, label: "Ventures" },
  { href: "/store", icon: Store, label: "Store" },
  { href: "/inventory", icon: Package, label: "Inventory" },
  { href: "/assets", icon: Tractor, label: "Assets" },
  { href: "/locations", icon: MapPin, label: "Locations" },
  { href: "/people", icon: Users, label: "People" },
  { href: "/reports", icon: LineChart, label: "Reports" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <aside className="group fixed left-0 top-14 z-20 hidden h-[calc(100vh-3.5rem)] w-14 flex-col border-r bg-background/80 backdrop-blur-sm transition-all duration-300 ease-in-out hover:w-56 sm:flex">
      <TooltipProvider delayDuration={0}>
        <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
          <AddNewButton />

          {navItems.map((item) => (
            <Tooltip key={item.href}>
              <TooltipTrigger asChild>
                <Link
                  href={item.href}
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground group-hover:w-full group-hover:justify-start group-hover:pl-3 md:h-8 md:w-8",
                    pathname === item.href &&
                      "bg-accent text-accent-foreground"
                  )}
                >
                  <item.icon className="h-5 w-5 shrink-0" />
                  {isClient && (
                    <span className="ml-4 hidden whitespace-nowrap group-hover:inline">
                      {item.label}
                    </span>
                  )}
                  <span className="sr-only group-hover:hidden">{item.label}</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right" className="group-hover:hidden">
                {item.label}
              </TooltipContent>
            </Tooltip>
          ))}
        </nav>
        <nav className="mt-auto flex flex-col items-center gap-4 px-2 sm:py-5">
          <Tooltip>
            <TooltipTrigger asChild>
              <Link
                href="/settings"
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground group-hover:w-full group-hover:justify-start group-hover:pl-3 md:h-8 md:w-8",
                  pathname === "/settings" &&
                    "bg-accent text-accent-foreground"
                )}
              >
                <Settings className="h-5 w-5 shrink-0" />
                {isClient && (
                    <span className="ml-4 hidden whitespace-nowrap group-hover:inline">
                      Settings
                    </span>
                  )}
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
