import type { ReactNode } from 'react';
import DashboardShell from '@/shared/layout/ui/DashboardShell';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <DashboardShell role="admin">{children}</DashboardShell>;
}