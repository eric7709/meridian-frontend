// app/(dashboard)/admin/layout.tsx
import type { ReactNode } from 'react';
import AuthGate from '@/shared/layout/ui/AuthGate';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <AuthGate allowedRole="ADMIN">{children}</AuthGate>;
}