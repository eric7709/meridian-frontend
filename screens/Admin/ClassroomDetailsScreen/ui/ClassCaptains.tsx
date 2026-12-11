'use client';

import { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { apiPath } from '@/features/common/utils';
import StudentSearchSelect from '@/shared/ui/StudentSearchSelect';
import axiosInstance from '@/shared/utils/axiosInstance';
import { getErrorMessage } from '@/shared/utils/apiError';

type Captains = { captainId: number | null; assistantCaptainId: number | null };
const POSTS = [['captainId', 'Class captain'], ['assistantCaptainId', 'Assistant class captain']] as const;

export default function ClassCaptains({ classId }: { classId: number }) {
  const url = apiPath(`/class-captains/${classId}`);
  const saved = useQuery({ queryKey: ['class-captains', classId], queryFn: async () => (await axiosInstance.get<Captains>(url)).data });
  const [draft, setDraft] = useState<Partial<Captains>>({});
  const value = { ...saved.data, ...draft };
  const save = useMutation({
    mutationFn: () => axiosInstance.put(url, value),
    onSuccess: async () => { await saved.refetch(); setDraft({}); toast.success('Class captains saved'); },
    onError: (error) => toast.error(getErrorMessage(error, 'Could not save the captains.')),
  });
  return (
    <section className="flex flex-wrap items-end gap-4 rounded-2xl bg-white p-5 shadow-sm">
      {POSTS.map(([key, label]) => (
        <div key={key} className="min-w-[200px] flex-1">
          <StudentSearchSelect label={label} classId={classId} clearable placeholder="Not set" value={value[key] ? String(value[key]) : ''}
            onChange={(v) => setDraft((d) => ({ ...d, [key]: v ? Number(v) : null }))} />
        </div>
      ))}
      <button type="button" disabled={!saved.data || save.isPending} onClick={() => save.mutate()} className="h-10 cursor-pointer rounded-lg bg-[#2F5BEA] px-4 text-[13px] font-bold text-white disabled:opacity-60">Save</button>
    </section>
  );
}
