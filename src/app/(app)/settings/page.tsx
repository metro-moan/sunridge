'use client';

import { useState } from 'react';
import { SettingsSidebar } from '@/components/settings/settings-sidebar';
import ProfileSettings from '@/components/settings/profile-settings';
import SecuritySettings from '@/components/settings/security-settings';
import UserManagementSettings from '@/components/settings/user-management-settings';
import NotificationsSettings from '@/components/settings/notifications-settings';
import IntegrationsSettings from '@/components/settings/integrations-settings';
import SettingsPlaceholder from '@/components/settings/placeholder';

type SettingsComponent = 'profile' | 'security' | 'userManagement' | 'notifications' | 'integrations' | null;

export default function SettingsPage() {
  const [activeComponent, setActiveComponent] = useState<SettingsComponent>('profile');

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
      default:
        return <SettingsPlaceholder />;
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
      <SettingsSidebar activeComponent={activeComponent} setActiveComponent={setActiveComponent} />
      <div className="flex-1">
        {renderComponent()}
      </div>
    </div>
  );
}
