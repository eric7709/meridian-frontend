'use client';

import { CalendarDays, Menu, Bell } from 'lucide-react';
import type { UserRole } from '@/screens/authScreens/utils/authTypes';
import { useAuthStore } from '@/screens/authScreens/utils/useAuthStore';
import { getInitials, ROLE_LABEL } from '../utils/userDisplay';

const CURRENT_SESSION_LABEL = 'First Term · 2026/27';

interface TopNavProps {
  role: UserRole;
  onMenuClick: () => void;
}

export default function TopNav({ role, onMenuClick }: TopNavProps) {
  const user = useAuthStore((state) => state.user);

  // Dynamic strings based on role
  const portalLabel = 
    role === 'teacher' ? 'Teacher Portal' : 
    role === 'admin' ? 'Admin Portal' : 
    'Student Portal';
    
  const displayRole = 
    role === 'teacher' ? 'Teacher' : 
    role === 'admin' ? 'Administrator' : 
    'Student';

  const firstName = user ? user.fullName.split(' ')[0] : 'User';

  return (
    <header className="sticky top-0 z-30 flex h-[65px] shrink-0 items-center justify-between gap-4 border-b border-[#E6E9F0] bg-white px-4 sm:px-6 lg:px-8">
      
      {/* LEFT: Mobile Menu & Greeting */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open menu"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-[#5B6475] transition-colors hover:bg-[#F4F5F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BEA] lg:hidden"
        >
          <Menu size={20} />
        </button>

        {/* Desktop Greeting */}
        <div className="hidden sm:block">
          <h1 className="text-[15px] font-bold text-[#14213D]">
            Welcome back, {firstName}
          </h1>
          <p className="text-[11px] font-medium text-[#8A94A6]">
            Here is your system overview.
          </p>
        </div>

        {/* Mobile Portal Label (Visible only on small screens) */}
        <span className="text-[13px] font-bold text-[#14213D] sm:hidden">
          {portalLabel}
        </span>
      </div>

      {/* RIGHT: Actions & Profile */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        
        {/* Session Pill (Hidden on very small screens) */}
        <div className="hidden items-center gap-1.5 rounded-md bg-[#F4F6FB] px-2.5 py-1.5 text-[11px] font-semibold text-[#2F5BEA] md:flex">
          <CalendarDays size={13} aria-hidden="true" />
          {CURRENT_SESSION_LABEL}
        </div>

        <div className="hidden h-5 w-px bg-[#E6E9F0] md:block" />

        {/* Notification Bell (Show for Teachers and Admins) */}
        {(role === 'teacher' || role === 'admin') && (
          <button className="relative flex h-9 w-9 items-center justify-center rounded-full text-[#5B6475] transition-colors hover:bg-[#F4F5F7]">
            <Bell size={18} />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#FF4D4D] ring-2 ring-white"></span>
          </button>
        )}

        {/* Profile Button */}
        <button className="flex items-center gap-2.5 rounded-full pl-1 pr-1 sm:pr-2 transition-colors hover:bg-[#F8F9FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BEA]">
          <div className="hidden text-right text-[12px] leading-tight sm:block">
            <p className="font-bold text-[#14213D]">
              {user ? user.fullName : ROLE_LABEL[role]}
            </p>
            <p className="text-[10px] font-medium text-[#8A94A6]">
              {displayRole}
            </p>
          </div>

          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EEF2FF] text-[11px] font-bold text-[#2F5BEA] ring-1 ring-[#2F5BEA]/20">
            {user ? getInitials(user.fullName) : ROLE_LABEL[role][0]}
          </div>
        </button>
      </div>
      
    </header>
  );
}