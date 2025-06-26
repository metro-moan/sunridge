'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { User, Shield, Users, Bell, Puzzle } from 'lucide-react';

type SettingsComponent = 'profile' | 'security' | 'userManagement' | 'notifications' | 'integrations' | null;

interface SettingsSidebarProps {
  activeComponent: SettingsComponent;
  setActiveComponent: (component: SettingsComponent) => void;
}

const navItems = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'userManagement', label: 'User Management', icon: Users },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'integrations', label: 'Integrations', icon: Puzzle },
];

export function SettingsSidebar({ activeComponent, setActiveComponent }: SettingsSidebarProps) {
  return (
    <aside className="w-full md:w-1/4 lg:w-1/5">
      <h2 className="mb-4 text-lg font-semibold tracking-tight">Settings</h2>
      <nav className="flex flex-col gap-1">
        {navItems.map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            onClick={() => setActiveComponent(item.id as SettingsComponent)}
            className={cn(
              'justify-start',
              activeComponent === item.id && 'bg-accent text-accent-foreground'
            )}
          >
            <item.icon className="mr-2 h-4 w-4" />
            {item.label}
          </Button>
        ))}
      </nav>
    </aside>
  );
}
