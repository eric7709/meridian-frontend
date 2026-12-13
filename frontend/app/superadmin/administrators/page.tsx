'use client';

import { useMemo, useState, type FormEvent } from 'react';
import { useBranchStore } from '@/features/branch/hooks/useBranchStore';
import { useAuthStore } from '@/features/auth/hooks/useAuthStore';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ShieldCheck, Pencil, Trash2, UserX, UserCheck } from 'lucide-react';
import { toast } from 'sonner';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import { getErrorMessage } from '@/shared/utils/apiError';
import BranchSelect from '@/shared/ui/BranchSelect';
import Modal from '@/shared/ui/Modal';

type Admin = { id: number; identifier: string; email: string; fullName: string; role: 'ADMIN' | 'SUPERADMIN'; active: boolean; createdAt?: string };
type Form = { fullName: string; email: string; role: 'ADMIN' | 'SUPERADMIN'; branchId: string };
const empty: Form = { fullName: '', email: '', role: 'ADMIN', branchId: '' };
const field = 'h-10 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] outline-none focus:border-[#2F5BEA]';

export default function AdministratorsPage() {
  const client = useQueryClient();
  const currentUser = useAuthStore((state) => state.user);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Admin | null>(null);
  const [deleting, setDeleting] = useState<Admin | null>(null);
  const [form, setForm] = useState<Form>(empty);
  const [saving, setSaving] = useState(false);
  const admins = useQuery({
    queryKey: ['superadmin', 'administrators'],
    queryFn: async () => {
      const branchId = useBranchStore.getState().selectedBranchId || undefined;
      const { data } = await axiosInstance.get<Admin[]>(apiPath('/users/administrators'), { params: { branchId } });
      return data;
    },
  });
  const set = (key: keyof Form, value: string) => setForm((current) => ({ ...current, [key]: value }));
  const closeEditor = () => { setOpen(false); setEditing(null); setForm(empty); };
  const beginEdit = (admin: Admin) => {
    setEditing(admin);
    setForm({ fullName: admin.fullName ?? '', email: admin.email ?? '', role: admin.role, branchId: '' });
    setOpen(true);
  };

  const statusMutation = useMutation({
    mutationFn: async ({ id, active }: { id: number; active: boolean }) => {
      const { data } = await axiosInstance.patch(apiPath(`/users/${id}/status`), undefined, { params: { active } });
      return data;
    },
    onSuccess: (_data, variables) => {
      toast.success(variables.active ? 'Administrator activated.' : 'Administrator deactivated.');
      void client.invalidateQueries({ queryKey: ['superadmin', 'administrators'] });
    },
    onError: (error) => toast.error(getErrorMessage(error, 'Could not update administrator status.')),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => axiosInstance.delete(apiPath(`/users/${id}`)),
    onSuccess: () => {
      toast.success('Administrator account deleted.');
      setDeleting(null);
      void client.invalidateQueries({ queryKey: ['superadmin', 'administrators'] });
    },
    onError: (error) => toast.error(getErrorMessage(error, 'Could not delete this administrator.')),
  });

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!form.fullName.trim() || !form.email.trim()) { toast.error('Enter the administrator name and email.'); return; }
    if (!editing && form.role === 'ADMIN' && !form.branchId) { toast.error('Choose the branch this administrator will manage.'); return; }
    setSaving(true);
    try {
      if (editing) {
        await axiosInstance.put(apiPath(`/users/${editing.id}`), { fullName: form.fullName.trim(), email: form.email.trim() });
        toast.success('Administrator details updated.');
      } else {
        await axiosInstance.post(apiPath('/users'), { fullName: form.fullName.trim(), email: form.email.trim(), role: form.role, active: true, branchId: form.role === 'ADMIN' ? Number(form.branchId) : null });
        toast.success('Administrator account created.');
      }
      closeEditor();
      await client.invalidateQueries({ queryKey: ['superadmin', 'administrators'] });
    } catch (error) {
      toast.error(getErrorMessage(error, editing ? 'Could not update administrator.' : 'Could not create the account.'));
    } finally { setSaving(false); }
  };

  const rows = useMemo(() => admins.data ?? [], [admins.data]);
  const isSelf = (admin: Admin) => String(admin.id) === String(currentUser?.id);

  return <div className="space-y-4">
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-sm"><div className="flex flex-wrap items-center justify-between gap-3"><div><h1 className="text-2xl font-extrabold text-[#14213D]">Administrators</h1><p className="mt-1 text-xs text-[#5B6475]">Manage administrator accounts. Create all accounts through Staff Registration.</p></div></div></div>
    <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-sm"><div className="overflow-x-auto"><table className="w-full text-left text-[13px] text-[#5B6475]"><thead className="border-b border-[#EEF0F4] bg-[#FAFBFC] text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]"><tr>{['Administrator','Login ID','Email','Role','Status','Created','Actions'].map((item) => <th key={item} className="px-4 py-3">{item}</th>)}</tr></thead><tbody className="divide-y divide-[#F0F2F5]">
      {admins.isPending ? <tr><td colSpan={7} className="p-8 text-center">Loading administrators…</td></tr> : admins.isError ? <tr><td colSpan={7} className="p-8 text-center text-red-600">Could not load administrator records.</td></tr> : rows.length === 0 ? <tr><td colSpan={7} className="p-8 text-center">No administrator accounts found.</td></tr> : rows.map((admin) => <tr key={admin.id} className="hover:bg-[#F8FAFF]"><td className="px-4 py-4"><div className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EEF2FF] text-[#2F5BEA]"><ShieldCheck size={15}/></span><span className="font-bold text-[#14213D]">{admin.fullName}</span>{isSelf(admin) && <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[9px] font-bold text-blue-700">You</span>}</div></td><td className="px-4 py-4">{admin.identifier}</td><td className="px-4 py-4">{admin.email}</td><td className="px-4 py-4">{admin.role === 'SUPERADMIN' ? 'Superadmin' : 'Branch admin'}</td><td className="px-4 py-4"><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${admin.active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>{admin.active ? 'Active' : 'Inactive'}</span></td><td className="px-4 py-4">{admin.createdAt ? new Date(admin.createdAt).toLocaleDateString() : '—'}</td><td className="px-4 py-4">{isSelf(admin) ? <span className="text-[11px] text-[#9AA3B2]">Current account</span> : <div className="flex items-center gap-1.5"><button title="Edit administrator" onClick={() => beginEdit(admin)} className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E9F0] text-[#526078] hover:border-[#2F5BEA] hover:text-[#2F5BEA]"><Pencil size={14}/></button><button title={admin.active ? 'Deactivate administrator' : 'Activate administrator'} disabled={statusMutation.isPending} onClick={() => statusMutation.mutate({ id: admin.id, active: !admin.active })} className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E9F0] text-[#526078] hover:border-amber-400 hover:text-amber-600 disabled:opacity-50">{admin.active ? <UserX size={14}/> : <UserCheck size={14}/>}</button><button title="Delete administrator" onClick={() => setDeleting(admin)} className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#F2DADA] text-red-600 hover:bg-red-50"><Trash2 size={14}/></button></div>}</td></tr>)}
    </tbody></table></div></div>

    {open && <Modal title={editing ? 'Edit administrator' : 'Add administrator'} description={editing ? 'Update this administrator account.' : 'Create a login account. A secure temporary password will be generated and emailed automatically.'} onClose={() => !saving && closeEditor()} footer={<><button onClick={closeEditor} disabled={saving} className="rounded-lg border px-4 py-2 text-xs font-semibold">Cancel</button><button form="admin-form" disabled={saving} className="rounded-lg bg-[#2F5BEA] px-4 py-2 text-xs font-bold text-white">{saving ? 'Saving…' : editing ? 'Save changes' : 'Create account'}</button></>}><form id="admin-form" onSubmit={submit} className="grid gap-3">{([['fullName','Full name','text'],['email','Email address','email']] as const).map(([key,label,type]) => <label key={key} className="grid gap-1 text-[11px] font-semibold text-[#5B6475]">{label}<input required type={type} value={form[key]} onChange={(event) => set(key, event.target.value)} className={field}/></label>)}<label className="grid gap-1 text-[11px] font-semibold text-[#5B6475]">Role<select value={form.role} disabled={Boolean(editing)} onChange={(event) => set('role', event.target.value)} className={`${field} disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500`}><option value="ADMIN">Branch administrator</option><option value="SUPERADMIN">Superadmin</option></select></label>{!editing && form.role === 'ADMIN' && <div className="grid gap-1 text-[11px] font-semibold text-[#5B6475]">Branch<BranchSelect value={form.branchId} onChange={(id) => set('branchId', id)}/></div>}</form></Modal>}
    {deleting && <Modal title="Delete administrator?" description={`This will permanently remove ${deleting.fullName}'s login account if no records depend on it. Consider deactivating the account instead.`} onClose={() => !deleteMutation.isPending && setDeleting(null)} footer={<><button onClick={() => setDeleting(null)} disabled={deleteMutation.isPending} className="rounded-lg border px-4 py-2 text-xs font-semibold">Cancel</button><button onClick={() => deleteMutation.mutate(deleting.id)} disabled={deleteMutation.isPending} className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white disabled:opacity-60">{deleteMutation.isPending && <Loader2 size={13} className="animate-spin"/>}Delete account</button></>}><p className="text-xs leading-5 text-[#5B6475]">If this account is still linked to staff or other school records, the server will prevent deletion and recommend deactivation instead.</p></Modal>}
  </div>;
}
