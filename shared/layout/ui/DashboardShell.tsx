'use client';

import { useEffect, useState, type ReactNode } from 'react';
import type { UserRole } from '@/screens/authScreens/utils/authTypes';
import AppSidebar from './AppSidebar';
import TopNav from './TopNav';

interface DashboardShellProps {
  role: UserRole;
  children: ReactNode;
}

export default function DashboardShell({ role, children }: DashboardShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);
  return (
    <div className="flex min-h-screen  bg-[#EDF0F6] text-[#14213D]">
      <aside className="sticky top-0 hidden h-screen w-65 shrink-0 lg:block">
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
      <div className="flex min-w-0 flex-1 flex-col">
        <TopNav role={role} onMenuClick={() => setMenuOpen(true)} />
        <main className="flex-1 px-4 py-4">
          {children}
        </main>
      </div>
    </div>
  );
}
