'use client';
import type { ReactNode } from 'react';
import AuthGate from '@/shared/layout/ui/AuthGate';
import { useAuthStore } from '@/features/auth/hooks/useAuthStore';

export default function SuperAdminLayout({ children }: { children: ReactNode }) {
  const isSuper = useAuthStore((s) => (s.user as { superAdmin?: boolean } | null)?.superAdmin);
  return <AuthGate allowedRole="ADMIN">{isSuper ? children : <p className="text-sm">Only a superadmin can open this page.</p>}</AuthGate>;
}
