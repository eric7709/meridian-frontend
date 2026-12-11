'use client';
import { useState, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import { getErrorMessage } from '@/shared/utils/apiError';

type Branch = { id: number; name: string };
const field = 'h-10 rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px]';
const button = 'h-10 rounded-lg bg-[#2F5BEA] px-4 text-[13px] font-semibold text-white';
const useBranches = () => useQuery({
  queryKey: ['branches'],
  queryFn: async () => (await axiosInstance.get<Branch[]>(apiPath('/branches'))).data,
});

const empty = { fullName: '', identifier: '', email: '', password: '', role: 'ADMIN', branchId: '' };

export default function AdministratorsPage() {
  const branches = useBranches();
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const set = (key: keyof typeof empty, value: string) => setForm((f) => ({ ...f, [key]: value }));
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const { branchId, ...user } = form;
    setSaving(true);
    try {
      await axiosInstance.post(apiPath('/users'), { ...user, active: true },
        { headers: { 'X-Branch-Id': user.role === 'ADMIN' ? branchId : '' } });
      setForm(empty);
      toast.success('Account created');
    } catch (error) { toast.error(getErrorMessage(error, 'Could not create the account.')); }
    finally { setSaving(false); }
  };
  const inputs = [['fullName', 'Full name', 'text'], ['identifier', 'Login ID', 'text'], ['email', 'Email', 'email'], ['password', 'Temporary password', 'password']] as const;
  return (
    <form onSubmit={submit} className="grid max-w-xl gap-3 rounded-2xl bg-white p-6 shadow-sm">
      <h1 className="text-xl font-extrabold text-[#14213D]">New administrator</h1>
      {inputs.map(([key, label, type]) => (
        <input key={key} required type={type} aria-label={label} placeholder={label} value={form[key]} onChange={(e) => set(key, e.target.value)} className={field} />
      ))}
      <select aria-label="Role" value={form.role} onChange={(e) => set('role', e.target.value)} className={field}>
        <option value="ADMIN">Branch admin</option>
        <option value="SUPERADMIN">Superadmin</option>
      </select>
      {form.role === 'ADMIN' && (
        <select required aria-label="Branch" value={form.branchId} onChange={(e) => set('branchId', e.target.value)} className={field}>
          <option value="">Select branch</option>
          {branches.data?.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>
      )}
      <button disabled={saving} className={button}>Create account</button>
    </form>
  );
}
