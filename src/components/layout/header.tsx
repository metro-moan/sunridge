
"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import {
  Bell,
  Home,
  LineChart,
  Mail,
  Package,
  PanelLeft,
  Search,
  Settings,
  Tractor,
  Users,
  MapPin,
  Moon,
  Sun,
  Leaf,
  Briefcase,
  Store,
  ChevronDown,
  Clock,
} from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { UserNav } from "@/components/layout/user-nav";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/lib/data";
import { navItems } from "@/lib/data";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import React from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { MessagesPhone } from "./messages-phone";

const MobileNavLink = ({ item }: { item: NavItem }) => {
  const pathname = usePathname();
  const isActive = pathname === item.href;

  if (item.subItems) {
    return (
      <Collapsible>
        <CollapsibleTrigger className="flex w-full items-center justify-between text-muted-foreground hover:text-foreground">
          <span className="flex items-center gap-4">
            <item.icon className="h-5 w-5" />
            {item.label}
          </span>
          <ChevronDown className="h-4 w-4" />
        </CollapsibleTrigger>
        <CollapsibleContent className="pl-8 pt-2">
          <nav className="grid gap-4 text-lg font-medium">
            {item.subItems.map((subItem) => (
              <MobileNavLink key={subItem.href} item={subItem} />
            ))}
          </nav>
        </CollapsibleContent>
      </Collapsible>
    );
  }

  return (
    <Link
      href={item.href}
      className={cn(
        "flex items-center gap-4",
        isActive
          ? "text-foreground"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      <item.icon className="h-5 w-5" />
      {item.label}
    </Link>
  );
};


export function Header() {
  const { setTheme, theme } = useTheme();
  const pathname = usePathname();
  const [isMessagesOpen, setIsMessagesOpen] = React.useState(false);
  const currentPath =
    pathname.split("/").pop()?.replace(/-/g, " ") || "Dashboard";

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const allNavItems = [...navItems, { href: "/settings", icon: Settings, label: "Settings" }];

  return (
    <>
      <header className="sticky top-0 z-30 flex h-14 items-center gap-4 bg-background/80 px-4 shadow-sm backdrop-blur-sm sm:px-6">
        <div className="flex items-center gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" variant="outline" className="sm:hidden">
                <PanelLeft className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="sm:max-w-xs">
              <nav className="grid gap-6 text-lg font-medium">
                <Link
                  href="/dashboard"
                  className="group flex h-10 shrink-0 items-center justify-start gap-2"
                >
                  <Leaf className="h-7 w-7 text-primary transition-all group-hover:scale-110 animate-pulse-glow rounded-full" />
                  <span className="text-xl font-bold font-headline">Sunridge Pro</span>
                </Link>
                {allNavItems.map((item) => (
                  <MobileNavLink key={item.label} item={item} />
                ))}
              </nav>
            </SheetContent>
          </Sheet>
          <Breadcrumb className="hidden md:flex">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/dashboard" className="flex items-center gap-2">
                    <Leaf className="h-7 w-7 text-primary animate-pulse-glow rounded-full" />
                    <span className="text-xl font-bold font-headline">Sunridge Pro</span>
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage key={currentPath} className="font-headline capitalize animate-bounce-in">
                  {currentPath}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <div className="flex w-full flex-1 items-center justify-center">
          <div className="w-full max-w-sm">
              <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                      type="search"
                      placeholder="Search..."
                      className="w-full rounded-lg bg-background pl-8"
                  />
              </div>
          </div>
        </div>

        <div className="flex items-center gap-x-2">
          <TooltipProvider delayDuration={0}>
              <Tooltip>
                  <TooltipTrigger asChild>
                      <Button asChild variant="ghost" size="icon" className="shrink-0">
                          <Link href="/system-definitions">
                              <Clock className="h-5 w-5" />
                              <span className="sr-only">System Definitions</span>
                          </Link>
                      </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                      <p>System Definitions</p>
                  </TooltipContent>
              </Tooltip>
          </TooltipProvider>

          <Button variant="ghost" size="icon" className="shrink-0" onClick={() => setIsMessagesOpen(prev => !prev)}>
            <Mail className="h-5 w-5" />
            <span className="sr-only">Messages</span>
          </Button>
          <Button variant="ghost" size="icon" className="shrink-0">
            <Bell className="h-5 w-5" />
            <span className="sr-only">Notifications</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="shrink-0"
          >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
          <UserNav />
        </div>
      </header>
      <MessagesPhone open={isMessagesOpen} onOpenChange={setIsMessagesOpen} />
    </>
  );
}
