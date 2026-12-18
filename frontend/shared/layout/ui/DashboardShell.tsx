'use client';

import { useEffect, useState, type ReactNode } from 'react';
import AppSidebar from './AppSidebar';
import TopNav from './TopNav';
import { Role } from '@/features';
import { useRealtimeEvents } from '@/shared/realtime/useRealtimeEvents';

interface DashboardShellProps {
  role: Role;
  children: ReactNode;
}

export default function DashboardShell({ role, children }: DashboardShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  useRealtimeEvents(); // live notifications, payments and term changes

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <div className="flex h-screen overflow-hidden bg-[#EDF0F6] text-[#14213D]">
      <aside className="hidden w-65 shrink-0 lg:block">
        <AppSidebar role={role} />
      </aside>

      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-[#14213D]/50"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="absolute left-0 top-0 h-full w-65">
            <AppSidebar role={role} onNavigate={() => setMenuOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <TopNav role={role} onMenuClick={() => setMenuOpen(true)} />
        <main className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}