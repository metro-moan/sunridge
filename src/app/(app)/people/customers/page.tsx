
import { redirect } from 'next/navigation';

export default function CustomersRedirectPage() {
  redirect('/people?tab=customers');
}
