
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { User, Shield, Users, Bell, Puzzle, LayoutGrid, ShieldCheck } from 'lucide-react';

type SettingsComponent = 'profile' | 'security' | 'userManagement' | 'roles' | 'notifications' | 'integrations' | 'categoryManagement' | null;

interface SettingsSidebarProps {
  activeComponent: SettingsComponent;
}

const navItems = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'userManagement', label: 'User Management', icon: Users },
  { id: 'roles', label: 'Roles & Permissions', icon: ShieldCheck },
  { id: 'categoryManagement', label: 'Category Management', icon: LayoutGrid },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'integrations', label: 'Integrations', icon: Puzzle },
];

export function SettingsSidebar({ activeComponent }: SettingsSidebarProps) {
  return (
    <aside className="w-full md:w-1/4 lg:w-1/5">
      <h2 className="mb-4 text-lg font-semibold tracking-tight">Settings</h2>
      <nav className="flex flex-col gap-1">
        {navItems.map((item) => (
            <Link key={item.id} href={`/settings?tab=${item.id}`} passHref>
                <Button
                    variant="ghost"
                    className={cn(
                    'justify-start',
                    activeComponent === item.id && 'bg-accent text-accent-foreground'
                    )}
                >
                    <item.icon className="mr-2 h-4 w-4" />
                    {item.label}
                </Button>
            </Link>
        ))}
      </nav>
    </aside>
  );
}
