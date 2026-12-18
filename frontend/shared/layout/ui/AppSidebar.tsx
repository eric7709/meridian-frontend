// shared/layout/ui/AppSidebar.tsx
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LogOut, HelpCircle, LayoutDashboard } from 'lucide-react';
import { useAuthStore } from '@/features/auth/hooks/useAuthStore';
import { useBranchStore } from '@/features/branch/hooks/useBranchStore';
import { Building2, ShieldCheck, ArrowRightLeft } from 'lucide-react';
import { NAV_ITEMS, type NavItem } from '../utils/navItems';
import { SCHOOL_NAME, SCHOOL_SHORT_NAME, PORTAL_LABEL, HELP_ROUTE } from '@/screens/AuthScreens/utils/authContent';
import { Role } from '@/features';

interface AppSidebarProps {
  role: Role;
  onNavigate?: () => void;
}

const ITEM_CLASS =
  'group relative flex min-h-[42px] items-center gap-3 rounded-lg px-3.5 text-[13px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BEA]/50';

/** Branch oversight comes first for a superadmin; Transfers sits with the people it moves. */
function superAdminItems(items: NavItem[]): NavItem[] {
  const rest = items.filter((item) => item.href !== '/admin/dashboard');
  const afterStaff = rest.findIndex((item) => item.href === '/admin/staff') + 1;
  return [
    { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Branches', href: '/superadmin/branches', icon: Building2 },
    { label: 'Administrators', href: '/superadmin/administrators', icon: ShieldCheck },
    ...rest.slice(0, afterStaff),
    { label: 'Transfers', href: '/superadmin/transfers', icon: ArrowRightLeft },
    ...rest.slice(afterStaff),
  ];
}

export default function AppSidebar({ role, onNavigate }: AppSidebarProps) {
  const pathname = usePathname();
  const isSuper = useAuthStore((s) => (s.user as { superAdmin?: boolean } | null)?.superAdmin);
  const router = useRouter();
  const clearUser = useAuthStore((state) => state.clearUser);
  const clearSelectedBranch = useBranchStore((state) => state.clearSelectedBranch);

  const handleSignOut = () => {
    clearUser();
    clearSelectedBranch();
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    onNavigate?.();
    router.push('/login');
  };

  return (
    <div className="flex h-full flex-col bg-[#0A101D] border-r border-white/5">
      
      {/* 1. Header / Branding */}
      <div className="flex h-[65px] shrink-0 items-center px-6 border-b border-white/5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#2F5BEA] text-[10px] font-black text-white shadow-sm">
            MIS
          </div>
          <div className="flex flex-col">
            <span className="text-[12px] font-bold text-white tracking-wide leading-tight" title={SCHOOL_NAME}>
              {SCHOOL_SHORT_NAME}
            </span>
            <span className="text-[9px] font-medium text-[#5B6B8A] mt-0.5">
              {PORTAL_LABEL[role]}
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
          {(isSuper ? superAdminItems(NAV_ITEMS[role]) : NAV_ITEMS[role]).map((item) => {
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
        
        <Link
          href={HELP_ROUTE[role]}
          onClick={onNavigate}
          className={`${ITEM_CLASS} font-medium text-[#8E9BB3] hover:bg-white/5 hover:text-white`}
        >
          <HelpCircle size={16} aria-hidden="true" className="text-[#5B6B8A] group-hover:text-white transition-colors" />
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