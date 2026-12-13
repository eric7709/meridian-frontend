'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { HOME_ROUTE } from '@/screens/AuthScreens/utils/authContent';
import { Role, useAuthMe } from '@/features';
import { useAuthStore } from '@/features/auth/hooks/useAuthStore';
import { useBranchStore } from '@/features/branch/hooks/useBranchStore';
import DashboardShell from './DashboardShell';

interface AuthGateProps {
  allowedRole: Role;
  children: ReactNode;
}

export default function AuthGate({ allowedRole, children }: AuthGateProps) {
  const router = useRouter();
  const [storesHydrated, setStoresHydrated] = useState(false);
  const { user, hasToken, isHydrating, isAuthError, retryAuth } = useAuthMe(storesHydrated);

  useEffect(() => {
    let active = true;
    Promise.all([
      useAuthStore.persist.rehydrate(),
      useBranchStore.persist.rehydrate(),
    ]).finally(() => {
      if (active) setStoresHydrated(true);
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!storesHydrated || !(!user && hasToken && isAuthError)) return;
    const retry = () => void retryAuth();
    const timer = setInterval(retry, 5000);
    window.addEventListener('online', retry);
    window.addEventListener('focus', retry);
    return () => {
      clearInterval(timer);
      window.removeEventListener('online', retry);
      window.removeEventListener('focus', retry);
    };
  }, [storesHydrated, user, hasToken, isAuthError, retryAuth]);

  useEffect(() => {
    if (!storesHydrated || isHydrating) return;
    if (!hasToken) {
      router.replace('/login');
      return;
    }
    if (user && user.role !== allowedRole) router.replace(HOME_ROUTE[user.role]);
  }, [storesHydrated, isHydrating, hasToken, user, allowedRole, router]);

  if (!storesHydrated || isHydrating || (!user && hasToken && !isAuthError)) {
    return <div className="min-h-screen bg-[#EDF0F6]" aria-label="Verifying session" />;
  }

  if (!user && hasToken && isAuthError) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#EDF0F6] px-4">
        <section className="w-full max-w-md rounded-xl bg-white p-6 shadow-sm">
          <h1 className="text-lg font-semibold text-[#14213D]">We couldn't verify your session</h1>
          <p className="mt-2 text-sm text-[#5B6475]">
            Your sign-in details are still saved. Check your connection or make sure the school server is running. We keep retrying automatically.
          </p>
          <button type="button" onClick={() => void retryAuth()} className="mt-5 inline-flex h-10 items-center justify-center rounded-lg bg-[#2F5BEA] px-4 text-sm font-semibold text-white hover:bg-[#2348c5]">
            Try again
          </button>
        </section>
      </main>
    );
  }

  if (!user || user.role !== allowedRole) return null;
  return <DashboardShell role={user.role}>{children}</DashboardShell>;
}
