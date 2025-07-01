
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Users, ShieldCheck, UsersRound, Truck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type PeopleNavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

const peopleNavItems: PeopleNavItem[] = [
  { href: '/people/team', label: 'Team Members', icon: Users },
  { href: '/people/roles', label: 'Roles & Permissions', icon: ShieldCheck },
  { href: '/people/customers', label: 'Customers', icon: UsersRound },
  { href: '/people/suppliers', label: 'Suppliers', icon: Truck },
];

export default function PeopleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navLinkClasses = "justify-start text-left w-full px-3 py-2 text-foreground/80 hover:bg-muted hover:text-foreground transition-colors text-base font-medium";

  return (
    <div className="grid md:grid-cols-[280px_1fr] h-[calc(100vh-80px)] gap-6">
      <aside className="bg-card p-4 flex flex-col shadow-sm rounded-lg">
        <h2 className="text-2xl font-bold text-primary mb-6 font-headline">People Hub</h2>
        <nav className="flex-grow space-y-1">
          {peopleNavItems.map((item) => (
            <Link key={item.href} href={item.href} passHref>
              <Button
                variant="ghost"
                className={cn(
                  navLinkClasses,
                  pathname === item.href && 'bg-muted text-primary'
                )}
              >
                <item.icon className="mr-3 h-5 w-5" />
                {item.label}
              </Button>
            </Link>
          ))}
        </nav>
      </aside>
      <main className="overflow-y-auto pr-4">
        {children}
      </main>
    </div>
  );
}
