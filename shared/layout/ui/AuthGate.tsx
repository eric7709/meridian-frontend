// shared/layout/ui/AuthGate.tsx
'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { HOME_ROUTE } from '@/screens/AuthScreens/utils/authContent';
import { Role, useAuthMe } from '@/features';
import DashboardShell from './DashboardShell';

interface AuthGateProps {
  allowedRole: Role;
  children: ReactNode;
}

export default function AuthGate({ allowedRole, children }: AuthGateProps) {
  const router = useRouter();
  const { user, hasToken, isHydrating } = useAuthMe();

  useEffect(() => { 
    if (isHydrating) return;
    if (!user) {
      router.replace('/login');
    } else if (user.role !== allowedRole) {
      router.replace(HOME_ROUTE[user.role]); // wrong dashboard, send to their own
    }
  }, [isHydrating, user, allowedRole, router]);

  if (isHydrating || (!user && hasToken)) return <div className="min-h-screen" />;
  if (!user || user.role !== allowedRole) return null;

  return <DashboardShell role={user.role}>{children}</DashboardShell>;
}