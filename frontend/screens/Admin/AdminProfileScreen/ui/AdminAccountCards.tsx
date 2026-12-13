import { BriefcaseBusiness, KeyRound, ShieldCheck, X, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useChangePassword } from '@/features/auth/hooks/useChangePassword';
import ProfileCard, { InfoRow } from '@/shared/ui/ProfileCard';
import type { StaffResponse } from '@/features/staff/types';
import type { UserResponse } from '@/features/user/types';

const FIT = { gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))' } as const;
const when = (iso?: string) => {
  if (!iso) return '';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
};
const pretty = (v?: string) => (v ? v.toLowerCase().replace(/(^|_)\w/g, (m) => m.replace('_', ' ').toUpperCase()) : '');

export function AdminAccountCard({ account }: { account?: UserResponse }) {
  return (
    <ProfileCard title="Account information" icon={<ShieldCheck size={16} />}>
      <div className="grid gap-x-7 gap-y-6" style={FIT}>
        <InfoRow label="Login ID" value={account?.identifier} />
        <InfoRow label="Email address" value={account?.email} />
        <InfoRow label="Account role" value={pretty(account?.role)} />
        <InfoRow label="Account status" value={account ? (account.active === false ? 'Disabled' : 'Active') : ''} />
        <InfoRow label="Date created" value={when(account?.createdAt)} />
        <InfoRow label="Last sign-in" value={when(account?.lastLoginAt)} />
      </div>
    </ProfileCard>
  );
}

export function AdminWorkCard({ staff, account, isSuperAdmin = false }: { staff?: StaffResponse; account?: UserResponse; isSuperAdmin?: boolean }) {
  return (
    <ProfileCard title="Employment details" icon={<BriefcaseBusiness size={16} />}>
      <div className="grid gap-x-7 gap-y-6" style={FIT}>
        <InfoRow label="Staff number" value={staff?.staffNo || (isSuperAdmin ? 'Not assigned' : undefined)} />
        <InfoRow label="Staff role" value={isSuperAdmin ? 'Super Administrator' : staff ? pretty(staff.staffRole) : undefined} />
        <InfoRow label="Department" value={staff?.departmentName || (isSuperAdmin ? 'Administration' : undefined)} />
        <InfoRow label="Employment type" value={staff ? pretty(staff.employmentType) : (isSuperAdmin ? 'Not specified' : undefined)} />
        <InfoRow label="Phone number" value={staff?.phone} />
        <InfoRow label="Nationality" value={staff?.nationality} />
        <InfoRow label="State of origin" value={staff?.stateOfOrigin} />
        <InfoRow label="LGA of origin" value={staff?.lgaOfOrigin} />
        <InfoRow label="Religion" value={staff?.religion} />
        <InfoRow label="Residential address" value={staff?.homeAddress} />
        <InfoRow label="Staff record created" value={when(staff?.createdAt)} />
      </div>
      {!staff && !isSuperAdmin && <div className="mt-4 rounded-xl border border-dashed border-[#DCE3EF] bg-[#F8FAFD] px-4 py-3 text-[12px] leading-5 text-[#7A8495]">No staff record is linked to this account yet.</div>}
    </ProfileCard>
  );
}

export function AdminSecurityCard() {
  const [open, setOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [message, setMessage] = useState('');
  const mutation = useChangePassword();

  const close = () => {
    setOpen(false);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setMessage('');
    mutation.reset();
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage('');
    if (newPassword !== confirmPassword) {
      setMessage('The new passwords do not match.');
      return;
    }
    try {
      await mutation.mutateAsync({ currentPassword, newPassword });
      setMessage('Your password has been changed successfully.');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error: unknown) {
      const e = error as { response?: { data?: { message?: string } }; message?: string };
      setMessage(e.response?.data?.message || e.message || 'Unable to change password. Please try again.');
    }
  };

  return (
    <>
      <ProfileCard title="Security" icon={<KeyRound size={15} />}>
        <p className="text-[13px] leading-5 text-[#5B6475]">Keep your account secure by updating your password regularly. You will need your current password to make a change.</p>
        <button type="button" onClick={() => { setOpen(true); setMessage(''); }} className="mt-4 inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-[#2F5BEA] px-4 text-[12px] font-bold text-white transition hover:bg-[#244BD0]">
          <KeyRound size={14} /> Change password
        </button>
      </ProfileCard>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 p-4" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
          <div role="dialog" aria-modal="true" aria-labelledby="change-password-title" className="w-full max-w-md rounded-2xl border border-[#E7ECF3] bg-white p-5 shadow-[0_20px_60px_rgba(15,23,42,0.18)] sm:p-6">
            <div className="mb-5 flex items-start justify-between gap-3">
              <div><h2 id="change-password-title" className="text-[17px] font-bold text-[#14213D]">Change password</h2><p className="mt-1 text-[12px] text-[#667085]">Enter your current password and choose a new one.</p></div>
              <button type="button" onClick={close} aria-label="Close" className="rounded-lg p-1.5 text-[#667085] hover:bg-slate-100"><X size={18} /></button>
            </div>
            <form onSubmit={submit} className="space-y-3.5">
              {[{label:'Current password',value:currentPassword,set:setCurrentPassword},{label:'New password',value:newPassword,set:setNewPassword},{label:'Confirm new password',value:confirmPassword,set:setConfirmPassword}].map((field) => (
                <label key={field.label} className="block"><span className="mb-1.5 block text-[11px] font-semibold text-[#475467]">{field.label}</span><div className="relative"><input required type={showPasswords ? 'text' : 'password'} value={field.value} onChange={(e) => field.set(e.target.value)} autoComplete="current-password" className="h-10 w-full rounded-lg border border-[#E2E8F0] bg-white px-3 pr-10 text-[13px] text-[#14213D] outline-none transition focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/10" />{field.label !== 'Current password' && null}</div></label>
              ))}
              <button type="button" onClick={() => setShowPasswords((v) => !v)} className="-mt-1 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#2F5BEA]">{showPasswords ? <EyeOff size={13}/> : <Eye size={13}/>} {showPasswords ? 'Hide passwords' : 'Show passwords'}</button>
              <p className="text-[10px] leading-4 text-[#98A2B3]">Use at least 8 characters, including a letter and a number.</p>
              {message && <div className={`rounded-lg px-3 py-2 text-[11px] ${message.includes('successfully') ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>{message}</div>}
              <div className="flex justify-end gap-2 pt-2"><button type="button" onClick={close} className="h-9 rounded-lg border border-[#E2E8F0] px-4 text-[12px] font-semibold text-[#475467] hover:bg-slate-50">Cancel</button><button type="submit" disabled={mutation.isPending} className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#2F5BEA] px-4 text-[12px] font-bold text-white hover:bg-[#244BD0] disabled:opacity-60">{mutation.isPending && <Loader2 size={13} className="animate-spin"/>}Update password</button></div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
