import { Briefcase, KeyRound, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import ProfileCard, { InfoRow } from '@/shared/ui/ProfileCard';
import type { StaffResponse } from '@/features/staff/types';
import type { UserResponse } from '@/features/user/types';

const FIT = { gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))' } as const;
const when = (iso?: string) => {
  if (!iso) return '';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
};
const pretty = (v?: string) => (v ? v.toLowerCase().replace(/(^|_)\w/g, (m) => m.replace('_', ' ').toUpperCase()) : '');

export function AdminAccountCard({ account }: { account?: UserResponse }) {
  return (
    <ProfileCard title="Account" icon={<ShieldCheck size={15} />}>
      <div className="grid gap-x-6 gap-y-6" style={FIT}>
        <InfoRow label="Sign-in ID" value={account?.identifier} />
        <InfoRow label="Email" value={account?.email} />
        <InfoRow label="Role" value={pretty(account?.role)} />
        <InfoRow label="Account status" value={account ? (account.active === false ? 'Disabled' : 'Active') : ''} />
        <InfoRow label="Member since" value={when(account?.createdAt)} />
        <InfoRow label="Last sign-in" value={when(account?.lastLoginAt)} />
      </div>
    </ProfileCard>
  );
}

export function AdminWorkCard({ staff }: { staff?: StaffResponse }) {
  return (
    <ProfileCard title="Work details" icon={<Briefcase size={15} />}>
      <div className="grid gap-x-6 gap-y-6" style={FIT}>
        <InfoRow label="Staff number" value={staff?.staffNo} />
        <InfoRow label="Department" value={staff?.departmentName} />
        <InfoRow label="Employment" value={pretty(staff?.employmentType)} />
        <InfoRow label="Phone" value={staff?.phone} />
      </div>
    </ProfileCard>
  );
}

export function AdminSecurityCard() {
  return (
    <ProfileCard title="Security" icon={<KeyRound size={15} />}>
      <p className="text-[13px] leading-5 text-[#5B6475]">To change your password, use “Forgot password” on the sign-in page. A reset link is sent to your email.</p>
      <Link href="/forgot-password" className="mt-4 inline-flex h-9 items-center justify-center rounded-lg border border-[#E6E9F0] bg-white px-4 text-[12px] font-bold text-[#2F5BEA] transition hover:bg-[#F0F4FF]">Reset my password</Link>
    </ProfileCard>
  );
}
