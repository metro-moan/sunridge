'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { SettingsSidebar } from '@/components/settings/settings-sidebar';
import ProfileSettings from '@/components/settings/profile-settings';
import SecuritySettings from '@/components/settings/security-settings';
import UserManagementSettings from '@/components/settings/user-management-settings';
import NotificationsSettings from '@/components/settings/notifications-settings';
import IntegrationsSettings from '@/components/settings/integrations-settings';
import SettingsPlaceholder from '@/components/settings/placeholder';
import CategoryManagementSettings from '@/components/settings/category-management-settings';

type SettingsComponent = 'profile' | 'security' | 'userManagement' | 'notifications' | 'integrations' | 'categoryManagement' | null;

function SettingsPageContent() {
  const searchParams = useSearchParams();
  const tab = searchParams.get('tab') as SettingsComponent;
  
  const [activeComponent, setActiveComponent] = useState<SettingsComponent>(tab || null);

  useEffect(() => {
    // Legacy support: if old 'roles' tab is accessed, redirect to the new 'userManagement' hub
    if (tab === 'roles' as any) {
        window.history.replaceState(null, '', '/settings?tab=userManagement');
        setActiveComponent('userManagement');
        return;
    }
    setActiveComponent(tab || null);
  }, [tab]);

  const renderComponent = () => {
    switch (activeComponent) {
      case 'profile':
        return <ProfileSettings />;
      case 'security':
        return <SecuritySettings />;
      case 'userManagement':
        return <UserManagementSettings />;
      case 'notifications':
        return <NotificationsSettings />;
      case 'integrations':
        return <IntegrationsSettings />;
      case 'categoryManagement':
        return <CategoryManagementSettings />;
      default:
        return <SettingsPlaceholder />;
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
      <SettingsSidebar activeComponent={activeComponent} />
      <div className="flex-1">
        {renderComponent()}
      </div>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <Suspense fallback={<div>Loading settings...</div>}>
      <SettingsPageContent />
    </Suspense>
  )
}
