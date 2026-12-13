'use client';

import { useEffect, useMemo, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Loader2, Search } from 'lucide-react';
import { toast } from 'sonner';
import Modal from '@/shared/ui/Modal';
import { getErrorMessage } from '@/shared/utils/apiError';
import { useAssignPrefect } from '@/features/prefect/hooks/useAssignPrefect';
import { useSearchStudents } from '@/features/student/hooks/useSearchStudents';
import { sectionLabel } from '@/features/prefect/utils';
import type { PrefectPost } from '@/features/prefect/types';
import { initials } from '../utils';

interface PrefectAssignModalProps {
  post: PrefectPost;
  onClose: () => void;
}

const PAGE_SIZE = 10;

/** JSS classes belong to the junior section, SS classes to the senior one; anything else is left in. */
const sectionOfClass = (className?: string | null): PrefectPost['section'] | null => {
  if (/^\s*JSS/i.test(className ?? '')) return 'JUNIOR';
  if (/^\s*SS/i.test(className ?? '')) return 'SENIOR';
  return null;
};

/** Search active students, 10 per page, and pick one to hold the post. */
export default function PrefectAssignModal({ post, onClose }: PrefectAssignModalProps) {
  const isEdit = post.studentId != null;
  const assign = useAssignPrefect();
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<number | null>(post.studentId);

  // Wait for a pause in typing so each keystroke does not hit the server.
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(query.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  const students = useSearchStudents({
    search: search || undefined,
    status: 'ACTIVE',
    page,
    limit: PAGE_SIZE,
  });

  const rows = useMemo(
    () =>
      (students.data?.data ?? []).filter((s) => {
        const section = sectionOfClass(s.currentClassName);
        return section === null || section === post.section;
      }),
    [students.data, post.section],
  );
  const totalPages = Math.max(1, students.data?.totalPages ?? 1);

  const save = async (studentId: number | null) => {
    try {
      await assign.mutateAsync({ id: post.id, studentId });
      toast.success(studentId == null ? `${post.title} is now vacant` : `${post.title} assigned`);
      onClose();
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not save this post.'));
    }
  };

  const unchanged = selected === post.studentId;

  return (
    <Modal
      fixedHeight
      title={isEdit ? `Change ${post.title}` : `Assign ${post.title}`}
      description={`Search active ${sectionLabel(post.section).toLowerCase()} school students.`}
      onClose={() => !assign.isPending && onClose()}
      footer={
        <>
          {isEdit && (
            <button
              type="button"
              disabled={assign.isPending}
              onClick={() => void save(null)}
              className="mr-auto rounded-lg px-3 py-2 text-[12px] font-semibold text-[#C62828] transition hover:bg-[#FFEBEE] disabled:opacity-50"
            >
              Remove student
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            disabled={assign.isPending}
            className="rounded-lg border border-[#E6E9F0] bg-white px-3.5 py-2 text-[12px] font-semibold text-[#14213D] transition hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={assign.isPending || selected == null || unchanged}
            onClick={() => selected != null && void save(selected)}
            className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-3.5 py-2 text-[12px] font-bold text-white transition hover:bg-[#2348c5] disabled:opacity-60"
          >
            {assign.isPending && <Loader2 size={14} className="animate-spin" />}
            {isEdit ? 'Save' : 'Assign'}
          </button>
        </>
      }
    >
      <div className="flex h-full flex-col gap-3">
        <div className="relative flex shrink-0 items-center">
          <Search size={14} className="absolute left-3 text-[#8A94A6]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name or student no..."
            className="h-9 w-full rounded-lg border border-[#E6E9F0] bg-white pl-9 pr-4 text-[12px] text-[#14213D] outline-none transition placeholder:text-[#8A94A6] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
          />
        </div>

        {/* Fixed height so the dialog does not shrink and grow as results change. */}
        <div className="min-h-0 flex-1">
          {students.isPending ? (
            <div className="flex h-full items-center justify-center gap-2 text-[13px] text-[#8A94A6]">
              <Loader2 size={16} className="animate-spin" /> Loading students...
            </div>
          ) : students.isError ? (
            <p role="alert" className="flex h-full items-center justify-center text-center text-[13px] text-[#C62828]">Students could not be loaded.</p>
          ) : rows.length === 0 ? (
            <p className="flex h-full items-center justify-center text-center text-[13px] text-[#8A94A6]">
              {search ? 'No students match your search.' : `No active ${sectionLabel(post.section).toLowerCase()} school students found.`}
            </p>
          ) : (
            <ul className="h-full divide-y divide-[#F0F2F5] overflow-y-auto rounded-lg border border-[#E6E9F0]">
              {rows.map((c) => {
                const id = c.id as number;
                const isSelected = selected === id;
                return (
                  <li key={id}>
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelected(id)}
                      className={`flex w-full items-center gap-3 px-3 py-2.5 text-left transition ${
                        isSelected ? 'bg-[#EEF2FF]' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[10px] font-bold text-blue-700">
                        {initials(c.userFullName)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-semibold text-[#14213D]">{c.userFullName ?? 'Unnamed student'}</p>
                        <p className="truncate text-[11px] text-[#8A94A6]">
                          {c.studentNo ?? '—'} · {c.currentClassName ?? 'No class'}
                        </p>
                      </div>
                      {id === post.studentId && (
                        <span className="shrink-0 rounded-full bg-[#E8F5E9] px-2 py-0.5 text-[10px] font-bold text-[#2E7D32]">
                          Current
                        </span>
                      )}
                      {isSelected && <Check size={16} className="shrink-0 text-[#2F5BEA]" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className={`flex h-8 shrink-0 items-center justify-between text-[12px] text-[#5B6475] ${totalPages > 1 ? '' : 'invisible'}`} aria-hidden={totalPages <= 1}>
            <button
              type="button"
              disabled={page <= 1 || students.isFetching}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="flex items-center gap-1 rounded-lg border border-[#E6E9F0] px-2.5 py-1.5 font-semibold transition hover:bg-slate-50 disabled:opacity-50"
            >
              <ChevronLeft size={14} /> Previous
            </button>
            <span>Page {page} of {totalPages}</span>
            <button
              type="button"
              disabled={page >= totalPages || students.isFetching}
              onClick={() => setPage((p) => p + 1)}
              className="flex items-center gap-1 rounded-lg border border-[#E6E9F0] px-2.5 py-1.5 font-semibold transition hover:bg-slate-50 disabled:opacity-50"
            >
              Next <ChevronRight size={14} />
            </button>
        </div>
      </div>
    </Modal>
  );
}
