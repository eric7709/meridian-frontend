'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Loader2, Search } from 'lucide-react';
import { toast } from 'sonner';
import Modal from '@/shared/ui/Modal';
import { getErrorMessage } from '@/shared/utils/apiError';
import { useAssignPrefect } from '@/features/prefect/hooks/useAssignPrefect';
import { usePrefectCandidates } from '@/features/prefect/hooks/usePrefectCandidates';
import { sectionLabel } from '@/features/prefect/utils';
import type { PrefectPostResponse } from '@/features/prefect/types';
import { initials } from '../utils';

interface PrefectAssignModalProps {
  post: PrefectPostResponse;
  onClose: () => void;
}

const PAGE_SIZE = 10;

/** Search students, 10 per page, and assign one to the post with a single click. */
export default function PrefectAssignModal({ post, onClose }: PrefectAssignModalProps) {
  const isEdit = post.studentId != null;
  const assign = useAssignPrefect();
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  // Wait for a pause in typing so each keystroke does not hit the server.
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(query.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  const candidates = usePrefectCandidates(post.id, {
    search: search || undefined,
    page,
    limit: PAGE_SIZE,
  });

  const rows = candidates.data?.data ?? [];
  const totalPages = Math.max(1, candidates.data?.totalPages ?? 1);
  const section = sectionLabel(post.section).toLowerCase();

  // Which student is being saved right now (null = removing, undefined = nothing).
  const savingId = assign.isPending ? assign.variables?.studentId : undefined;

  const save = async (studentId: number | null) => {
    try {
      await assign.mutateAsync({ postId: post.id, studentId });
      toast.success(studentId == null ? `${post.title} is now vacant` : `${post.title} assigned`);
      onClose();
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not save this post.'));
    }
  };

  return (
    <Modal
      title={isEdit ? `Change ${post.title}` : `Assign ${post.title}`}
      description={`Every active student this session. Only ${section} students can hold this post, and a student can hold only one.`}
      onClose={() => !assign.isPending && onClose()}
      footer={
        <>
          {isEdit && (
            <button
              type="button"
              disabled={assign.isPending}
              onClick={() => void save(null)}
              className="mr-auto flex items-center gap-1.5 rounded-lg px-3 py-2 text-[12px] font-semibold text-[#C62828] transition hover:bg-[#FFEBEE] disabled:opacity-50"
            >
              {savingId === null && <Loader2 size={14} className="animate-spin" />}
              Remove student
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            disabled={assign.isPending}
            className="rounded-lg border border-[#E6E9F0] bg-white px-3.5 py-2 text-[12px] font-semibold text-[#14213D] transition hover:bg-slate-50 disabled:opacity-50"
          >
            Close
          </button>
        </>
      }
    >
      <div className="flex flex-col gap-3">
        {/*
          Search box: the border lives on the wrapper, the icon and the input sit side by side.
          Nothing is absolutely positioned, so the icon can never land on top of the text.
        */}
        <label className="flex h-10 items-center gap-2 rounded-lg border border-[#E6E9F0] bg-white px-3 transition focus-within:border-[#2F5BEA] focus-within:ring-2 focus-within:ring-[#2F5BEA]/20">
          <Search size={16} className="shrink-0 text-[#8A94A6]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name or student number..."
            className="min-w-0 flex-1 text-[13px] text-[#14213D] placeholder:text-[#8A94A6]"
            style={{
              padding: 0,
              border: 'none',
              outline: 'none',
              boxShadow: 'none',
              background: 'transparent',
              height: '100%',
            }}
          />
        </label>

        {/* Fixed-height results area: the students scroll inside it. */}
        <div
          className="rounded-lg border border-[#E6E9F0]"
          style={{ height: 'min(340px, 42vh)', overflowY: 'auto', overscrollBehavior: 'contain' }}
        >
          {candidates.isPending ? (
            <div className="flex h-full items-center justify-center gap-2 text-[13px] text-[#8A94A6]">
              <Loader2 size={16} className="animate-spin" /> Loading students...
            </div>
          ) : candidates.isError ? (
            <p role="alert" className="flex h-full items-center justify-center text-center text-[13px] text-[#C62828]">
              Students could not be loaded.
            </p>
          ) : rows.length === 0 ? (
            <p className="flex h-full items-center justify-center text-center text-[13px] text-[#8A94A6]">
              {search ? 'No students match your search.' : 'No students found.'}
            </p>
          ) : (
            <ul className="divide-y divide-[#F0F2F5]">
              {rows.map((c) => {
                const isCurrent = c.id === post.studentId;
                const holdsOther = !!c.heldPost && !isCurrent;
                const isSaving = savingId === c.id;

                return (
                  <li key={c.id} className="flex items-center gap-3 px-3 py-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[11px] font-bold text-[#2F5BEA]">
                      {initials(c.fullName)}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14px] font-semibold text-[#14213D]">
                        {c.fullName || 'Unnamed student'}
                      </p>
                      <p className="truncate text-[12px] text-[#8A94A6]">
                        {c.studentNo ?? '—'} · {c.className ?? 'No class'}
                      </p>
                    </div>

                    {isCurrent ? (
                      <span className="shrink-0 rounded-full bg-[#E8F5E9] px-2.5 py-1 text-[11px] font-bold text-[#2E7D32]">
                        Current
                      </span>
                    ) : holdsOther ? (
                      <span className="max-w-[130px] shrink-0 truncate rounded-full bg-[#FFF4E5] px-2.5 py-1 text-[11px] font-bold text-[#B26A00]">
                        Holds {c.heldPost}
                      </span>
                    ) : !c.eligible ? (
                      <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-500">
                        Other section
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={assign.isPending}
                        onClick={() => void save(c.id)}
                        className="flex h-9 min-w-[72px] shrink-0 items-center justify-center rounded-lg bg-[#2F5BEA] px-4 text-[13px] font-bold text-white transition hover:bg-[#2348c5] disabled:opacity-60"
                      >
                        {isSaving ? <Loader2 size={14} className="animate-spin" /> : 'Assign'}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Always takes its space so the layout never jumps. */}
        <div
          className={`flex h-8 items-center justify-between text-[12px] text-[#5B6475] ${
            totalPages > 1 ? '' : 'invisible'
          }`}
          aria-hidden={totalPages <= 1}
        >
          <button
            type="button"
            disabled={page <= 1 || candidates.isFetching}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="flex items-center gap-1 rounded-lg border border-[#E6E9F0] px-2.5 py-1.5 font-semibold transition hover:bg-slate-50 disabled:opacity-50"
          >
            <ChevronLeft size={14} /> Previous
          </button>
          <span>
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages || candidates.isFetching}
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