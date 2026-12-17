'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { useMutation, useQuery } from '@tanstack/react-query';
import { ArrowUpRight, Pencil, Phone, ShieldCheck, UserRound, X } from 'lucide-react';
import { toast } from 'sonner';
import { apiPath } from '@/features/common/utils';
import StudentSearchSelect from '@/shared/ui/StudentSearchSelect';
import { useGetStudent } from '@/features/student/hooks/useGetStudent';
import axiosInstance from '@/shared/utils/axiosInstance';
import { getErrorMessage } from '@/shared/utils/apiError';

type Captains = { captainId: number | null; assistantCaptainId: number | null };

/** One class leader: the name links to the student's details page and the phone number sits right under it. */
function LeaderCard({ id, role, icon }: { id: number | null | undefined; role: string; icon: ReactNode }) {
  const student = useGetStudent(id ?? undefined);
  const data = student.data;
  const phone = data?.phone?.trim();

  return (
    <div className="flex items-center gap-3 rounded-xl bg-[#F7F9FF] p-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8EEFF] text-[#2F5BEA]">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold text-[#8A94A6]">{role}</p>
        {!id ? (
          <p className="mt-1 text-sm font-bold text-[#8A94A6]">Not assigned</p>
        ) : (
          <>
            <Link
              href={`/admin/students/${id}`}
              className="mt-1 inline-flex max-w-full items-center gap-1 text-sm font-bold text-[#14213D] transition hover:text-[#2F5BEA] hover:underline"
            >
              <span className="truncate">{data?.userFullName || (student.isLoading ? 'Loading…' : role)}</span>
              <ArrowUpRight size={13} className="shrink-0" aria-hidden="true" />
            </Link>
            <p className="mt-1 flex items-center gap-1.5 text-[12px] text-[#5B6475]">
              <Phone size={12} className="shrink-0 text-[#8A94A6]" aria-hidden="true" />
              {student.isLoading ? (
                <span className="text-[#8A94A6]">Loading…</span>
              ) : phone ? (
                <a href={`tel:${phone}`} className="font-medium hover:text-[#2F5BEA] hover:underline">{phone}</a>
              ) : (
                <span className="text-[#8A94A6]">No phone number</span>
              )}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default function ClassCaptains({ classId }: { classId: number }) {
  const url = apiPath(`/class-captains/${classId}`);
  const saved = useQuery({
    queryKey: ['class-captains', classId],
    queryFn: async () => (await axiosInstance.get<Captains>(url)).data,
  });
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<Captains>({ captainId: null, assistantCaptainId: null });

  useEffect(() => {
    if (saved.data) {
      setDraft({
        captainId: saved.data.captainId ?? null,
        assistantCaptainId: saved.data.assistantCaptainId ?? null,
      });
    }
  }, [saved.data]);

  const save = useMutation({
    mutationFn: () => axiosInstance.put(url, draft),
    onSuccess: async () => {
      await saved.refetch();
      setEditing(false);
      toast.success('Class leadership updated');
    },
    onError: (error) => toast.error(getErrorMessage(error, 'Could not update class leadership.')),
  });

  const update = (key: keyof Captains, value: number | null) =>
    setDraft((current) => ({ ...current, [key]: value }));

  return (
    <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0F2F5] px-5 py-4">
        <div>
          <h2 className="text-sm font-bold text-[#14213D]">Class leadership</h2>
          <p className="mt-1 text-[11px] text-[#8A94A6]">Current class captain and assistant captain</p>
        </div>
        {!editing ? (
          <button type="button" onClick={() => setEditing(true)} disabled={saved.isLoading || !saved.data}
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#2F5BEA] px-3.5 text-xs font-bold text-white transition hover:bg-[#244bd0] disabled:opacity-50">
            <Pencil size={13} /> Update
          </button>
        ) : (
          <button type="button" onClick={() => { setDraft({ captainId: saved.data?.captainId ?? null, assistantCaptainId: saved.data?.assistantCaptainId ?? null }); setEditing(false); }}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#E6E9F0] px-3.5 text-xs font-semibold text-[#596579] hover:bg-[#F8F9FA]">
            <X size={13} /> Cancel
          </button>
        )}
      </div>

      {saved.isLoading ? (
        <p className="px-5 py-6 text-sm text-[#8A94A6]">Loading class leadership…</p>
      ) : saved.isError ? (
        <p role="alert" className="px-5 py-6 text-sm text-red-600">{getErrorMessage(saved.error, 'Could not load class leadership.')}</p>
      ) : editing ? (
        <div className="space-y-4 p-5">
          <div className="grid gap-4 md:grid-cols-2">
            <StudentSearchSelect label="Class captain" classId={classId} clearable placeholder="Select class captain"
              value={draft.captainId ? String(draft.captainId) : ''} onChange={(value) => update('captainId', value ? Number(value) : null)}
              disabledValues={draft.assistantCaptainId ? [String(draft.assistantCaptainId)] : []} />
            <StudentSearchSelect label="Assistant class captain" classId={classId} clearable placeholder="Select assistant captain"
              value={draft.assistantCaptainId ? String(draft.assistantCaptainId) : ''} onChange={(value) => update('assistantCaptainId', value ? Number(value) : null)}
              disabledValues={draft.captainId ? [String(draft.captainId)] : []} />
          </div>
          <p className="text-[11px] text-[#8A94A6]">A student selected for one role is disabled in the other role.</p>
          <div className="flex justify-end">
            <button type="button" disabled={save.isPending} onClick={() => save.mutate()}
              className="h-9 rounded-lg bg-[#2F5BEA] px-4 text-xs font-bold text-white hover:bg-[#244bd0] disabled:opacity-60">
              {save.isPending ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </div>
      ) : (
        <div className="grid gap-3 p-5 sm:grid-cols-2">
          <LeaderCard id={saved.data?.captainId} role="Class captain" icon={<ShieldCheck size={19} />} />
          <LeaderCard id={saved.data?.assistantCaptainId} role="Assistant class captain" icon={<UserRound size={19} />} />
        </div>
      )}
    </section>
  );
}
