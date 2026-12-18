// shared/layout/ui/TopNav.tsx
'use client';

import { CalendarDays, Menu } from 'lucide-react';
import NotificationBell from './NotificationBell';
import BranchSwitcher from './BranchSwitcher';
import { useActiveTerm } from '@/features/term/hooks/useStartTerm';
import { useAuthStore } from '@/features/auth/hooks/useAuthStore';
import { PORTAL_LABEL, ROLE_LABEL } from '@/screens/AuthScreens/utils/authContent';
import { Role } from '@/features';
import { getInitials } from '../utils/userDisplay';
import { isHeadPost, useMyPrefectPosts } from '@/features/prefect';
import PrefectMark from '@/shared/prefect/ui/PrefectMark';

interface TopNavProps {
  role: Role;
  onMenuClick: () => void;
}

export default function TopNav({ role, onMenuClick }: TopNavProps) {
  const user = useAuthStore((state) => state.user);
  const activeTerm = useActiveTerm().data;
  const termName = activeTerm?.name ? `${activeTerm.name.charAt(0)}${activeTerm.name.slice(1).toLowerCase()} Term` : null;
  const termLabel = termName ? `${termName} · ${activeTerm?.sessionLabel ?? ''}`.trim() : 'No active term';

  const firstName = user?.fullName.split(' ')[0] ?? 'User';
  const displayRole = ROLE_LABEL[role];

  // Only students can hold a prefect post, so no request is made for other roles.
  const { data: posts = [] } = useMyPrefectPosts(role === 'STUDENT');
  const post = posts[0]; // head posts are sorted first
  const isHead = !!post && isHeadPost(post.title);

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

        <div className="hidden sm:block">
          <h1 className="text-[15px] font-bold text-[#14213D]">
            Welcome back, {firstName}
          </h1>
          <p className="text-[11px] font-medium text-[#8A94A6]">
            Here is your overview for today.
          </p>
        </div>

        <span className="text-[13px] font-bold text-[#14213D] sm:hidden">
          {PORTAL_LABEL[role]}
        </span>
      </div>

      {/* RIGHT: Actions & Profile */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        
        <div className="hidden items-center gap-1.5 rounded-md bg-[#F4F6FB] px-2.5 py-1.5 text-[11px] font-semibold text-[#2F5BEA] md:flex">
          <CalendarDays size={13} aria-hidden="true" />
          {termLabel}
        </div>

        <div className="hidden h-5 w-px bg-[#E6E9F0] md:block" />

        {(user as { superAdmin?: boolean } | null)?.superAdmin && <BranchSwitcher />}
        <NotificationBell />

        <button className="flex items-center gap-2.5 rounded-full pl-1 pr-1 sm:pr-2 transition-colors hover:bg-[#F8F9FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BEA]">
          <div className="hidden text-right text-[12px] leading-tight sm:block">
            <p className="flex items-center justify-end gap-1 font-bold text-[#14213D]">
              {post && <PrefectMark title={post.title} size={14} color="#2F5BEA" />}
              {user?.fullName ?? ROLE_LABEL[role]}
            </p>
            <p className={`text-[10px] ${isHead ? 'font-extrabold text-[#B7791F]' : 'font-medium text-[#8A94A6]'}`}>
              {post ? `${displayRole} · ${post.title}` : displayRole}
            </p>
          </div>

          <div className="relative">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold ${
                isHead
                  ? 'bg-[#FFF8E1] text-[#B7791F] ring-2 ring-[#F5B301]'
                  : 'bg-[#EEF2FF] text-[#2F5BEA] ring-1 ring-[#2F5BEA]/20'
              }`}
            >
              {user ? getInitials(user.fullName) : ROLE_LABEL[role][0]}
            </div>
            {post && (
              <span
                title={post.title}
                className="absolute -right-1.5 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-white shadow ring-1 ring-black/10"
              >
                <PrefectMark title={post.title} size={10} color="#2F5BEA" />
              </span>
            )}
          </div>
        </button>
      </div>
      
    </header>
  );
}