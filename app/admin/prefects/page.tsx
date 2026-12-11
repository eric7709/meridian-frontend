'use client';

import { useState, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useAuthStore } from '@/features/auth/hooks/useAuthStore';
import { apiPath } from '@/features/common/utils';
import StudentSearchSelect from '@/shared/ui/StudentSearchSelect';
import axiosInstance from '@/shared/utils/axiosInstance';
import { getErrorMessage } from '@/shared/utils/apiError';

type Post = { id: number; title: string; section: 'JUNIOR' | 'SENIOR'; studentId: number | null };
const field = 'h-10 rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px]';

export default function PrefectsPage() {
  const posts = useQuery({ queryKey: ['prefects'], queryFn: async () => (await axiosInstance.get<Post[]>(apiPath('/prefects'))).data });
  const isSuper = useAuthStore((s) => (s.user as { superAdmin?: boolean } | null)?.superAdmin);
  const needsBranch = isSuper && typeof window !== 'undefined' && !localStorage.getItem('branchId');
  const [title, setTitle] = useState('');
  const [section, setSection] = useState<Post['section']>('SENIOR');
  const run = async (request: () => Promise<unknown>) => {
    try { await request(); await posts.refetch(); return true; }
    catch (error) { toast.error(getErrorMessage(error, 'Could not save.')); return false; }
  };
  const create = async (e: FormEvent) => {
    e.preventDefault();
    if (await run(() => axiosInstance.post(apiPath('/prefects'), { title, section }))) setTitle('');
  };
  return (
    <div className="space-y-5 text-[#14213D]">
      <h1 className="text-xl font-extrabold">Prefects</h1>
      {needsBranch && <p className="text-[13px] text-amber-700">Select a branch in the top bar to assign students.</p>}
      {isSuper && <form onSubmit={create} className="flex flex-wrap gap-2">
        <input required list="prefect-titles" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Post title" className={field} />
        <datalist id="prefect-titles">{['Head Boy', 'Head Girl', 'Social Prefect', 'Sports Prefect'].map((t) => <option key={t} value={t} />)}</datalist>
        <select aria-label="Section" value={section} onChange={(e) => setSection(e.target.value as Post['section'])} className={field}>
          <option value="SENIOR">Senior</option>
          <option value="JUNIOR">Junior</option>
        </select>
        <button className="h-10 cursor-pointer rounded-lg bg-[#2F5BEA] px-4 text-[13px] font-bold text-white">Create post</button>
      </form>}
      {(['SENIOR', 'JUNIOR'] as const).map((group) => (
        <section key={group} className="rounded-2xl border border-[#E6E9F0] bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-sm font-bold">{group === 'SENIOR' ? 'Senior' : 'Junior'} prefects</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {posts.data?.filter((p) => p.section === group).map((p) => (
              <div key={p.id} className="flex items-end gap-2">
                <div className="min-w-0 flex-1">
                  {needsBranch ? <p className="text-[13px] font-semibold">{p.title}</p> : <StudentSearchSelect label={p.title} placeholder="Not assigned" clearable value={p.studentId ? String(p.studentId) : ''}
                    onChange={(v) => run(() => axiosInstance.put(apiPath(`/prefects/${p.id}`), { studentId: v ? Number(v) : null }))} />}
                </div>
                {isSuper && <button type="button" onClick={() => window.confirm(`Delete the ${p.title} post?`) && run(() => axiosInstance.delete(apiPath(`/prefects/${p.id}`)))} className="h-10 cursor-pointer px-2 text-[12px] font-semibold text-red-600">Delete</button>}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
