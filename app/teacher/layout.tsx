import type { ReactNode } from 'react';
import AuthGate from '@/shared/layout/ui/AuthGate';

export default function TeacherLayout({ children }: { children: ReactNode }) {
  return <AuthGate allowedRole="TEACHER">{children}</AuthGate>;

}
