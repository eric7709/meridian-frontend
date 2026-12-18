'use client';

import { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { apiPath } from '@/features/common/utils';
import { usePortalSubjects } from '@/features/portal/hooks/usePortalSubjects';
import type { AttendanceRegisterResponse, AttendanceStatus } from '@/features/attendance/types';
import axiosInstance from '@/shared/utils/axiosInstance';
import { getErrorMessage } from '@/shared/utils/apiError';

/** Everyone starts as present: the teacher only taps the students who are not. */
export default function AttendancePage() {
  const subjects = usePortalSubjects();
  const classes = [...new Map((subjects.data ?? []).map((s) => [s.classId, s.className])).entries()];
  const [picked, setPicked] = useState<number>();
  const classId = picked ?? classes[0]?.[0];
  const [changes, setChanges] = useState<Record<number, AttendanceStatus>>({});

  const register = useQuery({
    queryKey: ['attendance', 'today', classId],
    enabled: Boolean(classId),
    queryFn: async () => (await axiosInstance.get<AttendanceRegisterResponse>(apiPath('/attendance/today'), { params: { classId } })).data,
  });
  const rows = register.data?.entries ?? [];
  const statusOf = (id: number, saved?: AttendanceStatus) => changes[id] ?? saved ?? 'PRESENT';
  const count = (status: AttendanceStatus) => rows.filter((r) => statusOf(r.studentId!, r.status) === status).length;
  const mark = (id: number, status: AttendanceStatus) => setChanges((c) => ({ ...c, [id]: status }));

  const save = useMutation({
    mutationFn: () => axiosInstance.post(apiPath('/attendance'), {
      classId,
      termId: register.data?.termId,
      date: register.data?.date,
      entries: rows.map((r) => ({ studentId: r.studentId, status: statusOf(r.studentId!, r.status) })),
    }),
    onSuccess: async () => {
      await register.refetch();
      setChanges({});
      toast.success('Attendance saved');
    },
    onError: (error) => toast.error(getErrorMessage(error, 'Could not save attendance.')),
  });

  return (
    <div className="space-y-4 text-[#14213D]">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold">Attendance</h1>
          <p className="text-[13px] text-[#5B6475]">{register.data?.date} · Everyone is present. Tap anyone who is absent.</p>
        </div>
        <select aria-label="Class" value={classId ?? ''} onChange={(e) => { setPicked(Number(e.target.value)); setChanges({}); }} className="h-10 cursor-pointer rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] font-semibold">
          {classes.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </select>
      </div>

      {register.isError && <p className="text-sm text-red-600">{getErrorMessage(register.error, 'Could not load the class.')}</p>}
      {(subjects.isLoading || register.isLoading) && <p className="text-sm text-[#8A94A6]">Loading…</p>}

      <ul className="divide-y divide-[#F0F2F5] rounded-2xl border border-[#E6E9F0] bg-white shadow-sm">
        {rows.map((r) => {
          const status = statusOf(r.studentId!, r.status);
          const tone = status === 'ABSENT' ? 'bg-red-50' : status === 'LATE' ? 'bg-amber-50' : '';
          return (
            <li key={r.studentId} className={`flex items-center gap-2 pr-4 ${tone}`}>
              <button type="button" aria-pressed={status === 'ABSENT'} onClick={() => mark(r.studentId!, status === 'ABSENT' ? 'PRESENT' : 'ABSENT')} className="flex flex-1 cursor-pointer items-center justify-between gap-3 px-5 py-3 text-left">
                <span className="text-[13px] font-semibold">{r.studentName}<span className="block text-[11px] font-normal text-[#8A94A6]">{r.studentNo}</span></span>
                <span className="text-[11px] font-bold">{status}</span>
              </button>
              <button type="button" aria-pressed={status === 'LATE'} onClick={() => mark(r.studentId!, status === 'LATE' ? 'PRESENT' : 'LATE')} className="cursor-pointer rounded-lg border border-[#E6E9F0] bg-white px-3 py-1.5 text-[11px] font-semibold">Late</button>
            </li>
          );
        })}
      </ul>

      {rows.length > 0 && (
        <div className="sticky bottom-0 flex items-center justify-between rounded-2xl border border-[#E6E9F0] bg-white p-4 shadow-lg">
          <p className="text-[13px] font-semibold">{count('PRESENT')} present · {count('ABSENT')} absent · {count('LATE')} late</p>
          <button type="button" disabled={save.isPending || register.isFetching} onClick={() => save.mutate()} className="cursor-pointer rounded-lg bg-[#2F5BEA] px-5 py-2.5 text-[13px] font-bold text-white disabled:opacity-60">
            {save.isPending ? 'Saving…' : 'Save attendance'}
          </button>
        </div>
      )}
    </div>
  );
}
