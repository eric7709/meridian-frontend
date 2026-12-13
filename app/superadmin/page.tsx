import { redirect } from 'next/navigation';

// Superadmins use the regular admin dashboard as their landing page.
export default function SuperadminHomePage() {
  redirect('/admin/dashboard');
}
