
import { redirect } from 'next/navigation';

export default function OperationalPeriodsPage() {
  // This page is deprecated and replaced by the System Definitions Hub.
  redirect('/system-definitions');
}
