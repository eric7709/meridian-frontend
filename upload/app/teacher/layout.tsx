import type { ReactNode } from 'react';
import DashboardShell from '@/shared/layout/ui/DashboardShell';

export default function TeacherLayout({ children }: { children: ReactNode }) {
  return <DashboardShell role="teacher">{children}</DashboardShell>;
}
