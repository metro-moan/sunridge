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

const navItems = [
  { href: "/dashboard", icon: Home, label: "Dashboard" },
  { href: "/ventures", icon: Briefcase, label: "Ventures" },
  { href: "/store", icon: Store, label: "Store" },
  { href: "/inventory", icon: Package, label: "Inventory" },
  { href: "/assets", icon: Tractor, label: "Assets" },
  { href: "/locations", icon: MapPin, label: "Locations" },
  { href: "/people", icon: Users, label: "People" },
  { href: "/reports", icon: LineChart, label: "Reports" },
  { href: "/settings", icon: Settings, label: "Settings" },
];

export function Header() {
  const { setTheme, theme } = useTheme();
  const pathname = usePathname();
  const currentPath =
    pathname.split("/").pop()?.replace("-", " ") || "Dashboard";

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 animate-pulse-glow items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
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
              <Leaf className="h-7 w-7 text-primary transition-all group-hover:scale-110" />
              <span className="text-xl font-bold font-headline">Sunridge Pro</span>
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-4 px-2.5",
                  pathname === item.href
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
      <Breadcrumb className="hidden md:flex">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/dashboard" className="flex items-center gap-2">
                <Leaf className="h-7 w-7 text-primary" />
                <span className="text-xl font-bold font-headline">Sunridge Pro</span>
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="font-headline capitalize">
              {currentPath}
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="relative ml-auto flex items-center gap-x-2">
        <div className="relative flex-1 md:grow-0">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search..."
            className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[250px] transition-all duration-300 ease-in-out focus:md:w-[336px]"
          />
        </div>
        <Button variant="ghost" size="icon" className="shrink-0">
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
  );
}
