'use client';

import { Pencil, Plus, Trash2 } from 'lucide-react';
import { isHeadPost, sectionLabel, type PrefectPostResponse } from '@/features/prefect';
import PrefectMark from '@/shared/prefect/ui/PrefectMark';

interface PrefectTableProps {
  posts: PrefectPostResponse[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  /** Whether holders are known (a branch is selected). */
  showHolders: boolean;
  /** Whether assigning is possible right now. */
  canAssign: boolean;
  isSuperAdmin: boolean;
  onAssign: (post: PrefectPostResponse) => void;
  onDelete: (post: PrefectPostResponse) => void;
}

const ICON_BUTTON =
  'inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BEA]/40 disabled:cursor-not-allowed disabled:opacity-40';

export default function PrefectTable({
  posts,
  isLoading,
  isError,
  onRetry,
  showHolders,
  canAssign,
  isSuperAdmin,
  onAssign,
  onDelete,
}: PrefectTableProps) {
  // "Held by" and "Status" only mean something for one branch; without a branch they are left out entirely.
  const COLUMNS = showHolders ? 5 : 3;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-[13px] text-[#5B6475]">
        <thead className="border-b border-[#E6E9F0] bg-white text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
          <tr>
            <th className="px-5 py-3">Post</th>
            <th className="px-3 py-3">Section</th>
            {showHolders && <th className="px-3 py-3">Held by</th>}
            {showHolders && <th className="px-3 py-3">Status</th>}
            <th className="px-5 py-3 text-right">Action</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[#F0F2F5]">
          {isLoading ? (
            <tr><td colSpan={COLUMNS} role="status" className="p-8 text-center">Loading prefect posts…</td></tr>
          ) : isError ? (
            <tr>
              <td colSpan={COLUMNS} role="alert" className="p-8 text-center text-red-600">
                Prefect posts could not be loaded.{' '}
                <button type="button" onClick={onRetry} className="cursor-pointer font-bold underline">Retry</button>
              </td>
            </tr>
          ) : !posts.length ? (
            <tr><td colSpan={COLUMNS} className="p-8 text-center text-slate-500">No prefect posts match these filters.</td></tr>
          ) : (
            posts.map((post) => {
              const head = isHeadPost(post.title);
              const assigned = post.studentId != null;
              const holderName = post.studentName?.trim() || 'Student name unavailable';
              const actionLabel = assigned ? `Change who holds ${post.title}` : `Assign a student to ${post.title}`;

              return (
                <tr key={post.id} className="transition-colors hover:bg-[#F8F9FA]">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                          head ? 'bg-[#FFF8E1] ring-2 ring-[#F5B301]' : 'bg-[#EEF2FF]'
                        }`}
                      >
                        <PrefectMark title={post.title} size={15} color="#2F5BEA" />
                      </span>
                      <span className="font-semibold text-[#14213D]">{post.title}</span>
                    </div>
                  </td>

                  <td className="px-3 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        post.section === 'SENIOR' ? 'bg-[#EEF2FF] text-[#2F5BEA]' : 'bg-[#E6F6F1] text-[#12805C]'
                      }`}
                    >
                      {sectionLabel(post.section)}
                    </span>
                  </td>

                  {showHolders && (
                    <td className="px-3 py-3">
                      {assigned ? (
                        <div>
                          <p className="font-semibold text-[#14213D]">{holderName}</p>
                          <p className="text-[11px] text-[#8A94A6]">
                            {[post.studentNo, post.className].filter(Boolean).join(' · ') || '—'}
                          </p>
                        </div>
                      ) : (
                        <span className="font-medium text-[#8A94A6]">Unassigned</span>
                      )}
                    </td>
                  )}

                  {showHolders && (
                    <td className="px-3 py-3">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                          assigned ? 'bg-[#E6F6F1] text-[#12805C]' : 'bg-[#FFF4E0] text-[#B26A00]'
                        }`}
                      >
                        {assigned ? 'Assigned' : 'Vacant'}
                      </span>
                    </td>
                  )}

                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onAssign(post)}
                        disabled={!canAssign}
                        aria-label={actionLabel}
                        title={canAssign ? actionLabel : 'Select a branch in the top bar first'}
                        className={`${ICON_BUTTON} ${
                          assigned
                            ? 'border border-[#CBD6F7] bg-white text-[#2F5BEA] hover:bg-[#EEF2FF]'
                            : 'bg-[#2F5BEA] text-white hover:bg-[#2549C4]'
                        }`}
                      >
                        {assigned ? <Pencil size={14} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />}
                      </button>

                      {isSuperAdmin && (
                        <button
                          type="button"
                          onClick={() => onDelete(post)}
                          aria-label={`Delete the ${post.title} post`}
                          title="Delete post"
                          className={`${ICON_BUTTON} border border-[#F4C7C3] bg-white text-[#B42318] hover:bg-[#FDECEA]`}
                        >
                          <Trash2 size={14} aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
