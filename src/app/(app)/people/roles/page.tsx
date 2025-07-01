
import { redirect } from 'next/navigation';

export default function RolesPage() {
  // This page's functionality has been moved to Settings > Roles & Permissions
  redirect('/settings?tab=roles');
}
