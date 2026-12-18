'use client';

import { BadgeCheck, BriefcaseBusiness, Mail, UserRound } from 'lucide-react';
import { useAuthStore } from '@/features/auth/hooks/useAuthStore';
import { useGetUser } from '@/features/user/hooks';
import { useGetCurrentStaff } from '@/features/staff/hooks';
import { useDashboardStats } from '@/features/dashboard/hooks/useDashboardStats';
import { useActiveTerm } from '@/features/term/hooks/useStartTerm';
import AdminProfileHeader from './AdminProfileHeader';
import AdminOverviewStats from './AdminOverviewStats';
import { AdminAccountCard, AdminSecurityCard, AdminWorkCard } from './AdminAccountCards';

/** First letter of the first name and first letter of the last name ("Super Admin" -> "SA"). */
const initials = (name?: string) => {
  const parts = (name || 'A').split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? 'A';
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return `${first}${last}`.toUpperCase();
};
const roleLabel = (role?: string) => (role === 'IT_SUPPORT' ? 'IT Support' : role === 'ADMIN' ? 'Administrator' : role === 'SUPERADMIN' ? 'Super Administrator' : role ?? 'Staff');

export default function AdminProfileScreen() {
  const user = useAuthStore((s) => s.user);
  const account = useGetUser(user ? Number(user.id) : undefined);
  const staffQuery = useGetCurrentStaff();
  const stats = useDashboardStats();
  const term = useActiveTerm().data;

  if (!user) return null;
  const staff = staffQuery.data;
  const termLabel = term?.name ? `${term.name.charAt(0)}${term.name.slice(1).toLowerCase()} · ${term.sessionLabel ?? ''}`.trim() : 'No active term';
  const active = account.data?.active !== false;

  return (
    <div className="space-y-5 pb-6 font-sans text-slate-800">
      <AdminProfileHeader />

      <section className="relative overflow-hidden rounded-2xl bg-white shadow-[0_3px_16px_rgba(20,33,61,0.045)]" style={{ border: '1px solid #E7ECF3' }}>
        <div className="relative h-[116px] overflow-hidden bg-gradient-to-r from-[#14213D] via-[#1D3475] to-[#2F5BEA]">
          <div className="absolute inset-0 opacity-[0.13]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '20px 20px' }} />
          <div className="absolute -right-8 -top-28 h-64 w-64 rounded-full border-[34px] border-white/10" />
          <div className="absolute right-24 top-8 h-28 w-28 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute left-6 top-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/65"><span className="h-1.5 w-1.5 rounded-full bg-white/80" /> Meridian account</div>
        </div>
        <div className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-end sm:justify-between sm:px-7 sm:py-5">
          <div className="-mt-12 flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:gap-4">
            <div className="flex h-[96px] w-[96px] shrink-0 items-center justify-center rounded-full border-[3px] border-[#2F5BEA] bg-white text-[30px] font-extrabold tracking-tight text-[#2F5BEA] shadow-[0_4px_14px_rgba(47,91,234,0.12)]">{initials(user.fullName)}</div>
            <div className="min-w-0 pb-1">
              <div className="mb-1 flex flex-wrap items-center gap-2"><span className="rounded-full bg-[#EEF3FF] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#2F5BEA]">{roleLabel(user.role)}</span><span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold ${active ? 'bg-[#EAF8F0] text-[#16865A]' : 'bg-[#FFF0F0] text-[#C43D3D]'}`}><BadgeCheck size={12} />{active ? 'Active account' : 'Disabled account'}</span></div>
              <h2 className="break-words text-[23px] font-extrabold tracking-[-0.035em] text-[#14213D]">{user.fullName}</h2>
              <p className="mt-1 flex items-center gap-1.5 break-all text-[12px] text-[#758094]"><Mail size={13} className="shrink-0" />{user.email}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 sm:pb-1">
            {staff?.staffNo && <span className="inline-flex items-center gap-2 rounded-lg bg-[#F8FAFD] px-3 py-2 text-[11px] font-bold text-[#42516A]" style={{ border: '1px solid #F0F2F6' }}><BriefcaseBusiness size={13} className="text-[#2F5BEA]" />{staff.staffNo}</span>}
            {staff?.departmentName && <span className="inline-flex items-center gap-2 rounded-lg bg-[#F8FAFD] px-3 py-2 text-[11px] font-semibold text-[#42516A]" style={{ border: '1px solid #F0F2F6' }}><UserRound size={13} className="text-[#2F5BEA]" />{staff.departmentName}</span>}
          </div>
        </div>
      </section>

      <AdminOverviewStats stats={stats.data} termLabel={termLabel} loading={stats.isLoading} />

      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.8fr)]">
        <div className="space-y-4">
          <AdminAccountCard account={account.data} />
          <AdminWorkCard staff={staff} account={account.data} isSuperAdmin={user.role === 'SUPERADMIN'} />
        </div>
        <div className="space-y-4"><AdminSecurityCard /></div>
      </div>
    </div>
  );
}
