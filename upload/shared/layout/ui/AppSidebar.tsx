'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LogOut, HelpCircle } from 'lucide-react';
import type { UserRole } from '@/screens/authScreens/utils/authTypes';
import { useAuthStore } from '@/screens/authScreens/utils/useAuthStore';
import { NAV_ITEMS } from '../utils/navItems';

interface AppSidebarProps {
  role: UserRole;
  onNavigate?: () => void;
}

const ITEM_CLASS =
  'group relative flex min-h-[42px] items-center gap-3 rounded-lg px-3.5 text-[13px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BEA]/50';

export default function AppSidebar({ role, onNavigate }: AppSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const clearUser = useAuthStore((state) => state.clearUser);

  const handleSignOut = () => {
    clearUser();
    onNavigate?.();
    router.push('/login');
  };

  // Dynamic portal label based on role
  const portalLabel = 
    role === 'teacher' ? 'Teacher Portal' : 
    role === 'admin' ? 'Admin Portal' : 
    'Student Portal';

  // Dynamic help link based on role
  const helpHref = 
    role === 'teacher' ? '/teacher/help' : 
    role === 'admin' ? '/admin/help' : 
    '/student/help';

  return (
    <div className="flex h-full flex-col bg-[#0A101D] border-r border-white/5">
      
      {/* 1. Header / Branding (Minimalist) */}
      <div className="flex h-[65px] shrink-0 items-center px-6 border-b border-white/5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#2F5BEA] text-[10px] font-black text-white shadow-sm">
            M
          </div>
          <div className="flex flex-col">
            <span className="text-[13px] font-bold text-white tracking-wide leading-none">
              Meridian
            </span>
            <span className="text-[9px] font-medium text-[#5B6B8A] mt-0.5">
              {portalLabel}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation */}
      <nav aria-label="Main" className="flex flex-1 flex-col px-3 py-6 overflow-y-auto">
        
        <div className="mb-2 px-3 text-[10px] font-bold uppercase tracking-wider text-[#4A5A7A]">
          Main Menu
        </div>

        <div className="space-y-0.5">
          {NAV_ITEMS[role].map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? 'page' : undefined}
                className={`${ITEM_CLASS} ${
                  active
                    ? 'bg-white/10 font-semibold text-white'
                    : 'font-medium text-[#8E9BB3] hover:bg-white/5 hover:text-white'
                }`}
              >
                {/* Active Indicator Line */}
                {active && (
                  <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r-full bg-[#2F5BEA]" />
                )}
                
                <Icon 
                  size={16} 
                  aria-hidden="true" 
                  className={`${active ? 'text-[#2F5BEA]' : 'text-[#5B6B8A] group-hover:text-white transition-colors'}`} 
                />
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="mt-6 mb-2 px-3 text-[10px] font-bold uppercase tracking-wider text-[#4A5A7A]">
          System
        </div>
        
        {/* Dynamic Help Link */}
        <Link
          href={helpHref}
          onClick={onNavigate}
          className={`${ITEM_CLASS} ${
            pathname === helpHref
              ? 'bg-white/10 font-semibold text-white'
              : 'font-medium text-[#8E9BB3] hover:bg-white/5 hover:text-white'
          }`}
        >
          {pathname === helpHref && (
            <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r-full bg-[#2F5BEA]" />
          )}
          <HelpCircle 
            size={16} 
            aria-hidden="true" 
            className={`${pathname === helpHref ? 'text-[#2F5BEA]' : 'text-[#5B6B8A] group-hover:text-white transition-colors'}`} 
          />
          Help & Support
        </Link>
      </nav>

      {/* 3. Footer / Sign Out */}
      <div className="mt-auto p-3 border-t border-white/5">
        <button
          type="button"
          onClick={handleSignOut}
          className={`${ITEM_CLASS} w-full font-medium text-[#8E9BB3] hover:bg-[#FF4D4D]/10 hover:text-[#FF8080]`}
        >
          <LogOut size={16} aria-hidden="true" className="text-[#5B6B8A] group-hover:text-[#FF8080] transition-colors" />
          Sign out
        </button>
      </div>
      
    </div>
  );
}