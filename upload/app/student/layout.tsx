import type { ReactNode } from 'react';
import DashboardShell from '@/shared/layout/ui/DashboardShell';

export default function StudentLayout({ children }: { children: ReactNode }) {
  return <DashboardShell role="student">{children}</DashboardShell>;
}
