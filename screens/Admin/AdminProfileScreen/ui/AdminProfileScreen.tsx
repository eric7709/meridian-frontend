'use client';

import { BadgeCheck } from 'lucide-react';
import { useAuthStore } from '@/features/auth/hooks/useAuthStore';
import { useGetUser } from '@/features/user/hooks';
import { useSearchStaff } from '@/features/staff/hooks';
import { useDashboardStats } from '@/features/dashboard/hooks/useDashboardStats';
import { useActiveTerm } from '@/features/term/hooks/useStartTerm';
import ProfileHeroCard, { HeroChip } from '@/shared/ui/ProfileHeroCard';
import AdminProfileHeader from './AdminProfileHeader';
import AdminOverviewStats from './AdminOverviewStats';
import { AdminAccountCard, AdminSecurityCard, AdminWorkCard } from './AdminAccountCards';

const initials = (name?: string) => (name || 'A').split(/\s+/).filter(Boolean).map((p) => p[0]).slice(0, 2).join('').toUpperCase();
const roleLabel = (role?: string) => (role === 'IT_SUPPORT' ? 'IT Support' : role === 'ADMIN' ? 'Administrator' : role ?? 'Staff');

/** The signed-in admin's own page: who they are, their work record, and the school at a glance. */
export default function AdminProfileScreen() {
  const user = useAuthStore((s) => s.user);
  const account = useGetUser(user ? Number(user.id) : undefined);
  const staffSearch = useSearchStaff({ search: user?.fullName, page: 1, limit: 10 });
  const stats = useDashboardStats();
  const term = useActiveTerm().data;

  if (!user) return null;
  // the staff record that belongs to this login (matched by email, since names can repeat)
  const staff = (staffSearch.data?.data ?? []).find((s) => s.userEmail?.toLowerCase() === user.email.toLowerCase());
  const termLabel = term?.name ? `${term.name.charAt(0)}${term.name.slice(1).toLowerCase()} · ${term.sessionLabel ?? ''}`.trim() : 'No active term';
  const active = account.data?.active !== false;

  return (
    <div className="space-y-4 font-sans text-slate-800">
      <AdminProfileHeader />
      <ProfileHeroCard
        eyebrow={roleLabel(user.role)}
        name={user.fullName}
        email={user.email}
        initials={initials(user.fullName)}
        badge={
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 14px', borderRadius: 999, fontSize: 12, fontWeight: 700, background: active ? '#ECFDF3' : '#FEF2F2', color: active ? '#15803D' : '#B91C1C', border: `1px solid ${active ? '#BBF7D0' : '#FECACA'}` }}>
            <BadgeCheck size={14} />{active ? 'Active' : 'Disabled'}
          </span>
        }
      >
        {staff?.staffNo && <HeroChip mono>{staff.staffNo}</HeroChip>}
        {staff?.departmentName && <HeroChip>{staff.departmentName}</HeroChip>}
        <HeroChip>{roleLabel(user.role)}</HeroChip>
      </ProfileHeroCard>
      <AdminOverviewStats stats={stats.data} termLabel={termLabel} loading={stats.isLoading} />
      <div className="flex flex-wrap items-start gap-4">
        <div className="min-w-0 space-y-4" style={{ flex: '2 1 460px' }}>
          <AdminAccountCard account={account.data} />
          <AdminWorkCard staff={staff} />
        </div>
        <div className="min-w-0 space-y-4" style={{ flex: '1 1 280px' }}>
          <AdminSecurityCard />
        </div>
      </div>
    </div>
  );
}
