'use client';

import { CalendarDays, Megaphone, Pencil, Trash2 } from 'lucide-react';
import type { AnnouncementResponse } from '@/features/announcement/types';
import { AUDIENCE_LABEL, AUDIENCE_STYLE, formatEventDate } from '../utils';

interface AnnouncementListProps {
  items: AnnouncementResponse[];
  loading: boolean;
  /** False for a school-wide announcement when the viewer is not a superadmin. */
  canModify: (item: AnnouncementResponse) => boolean;
  onEdit: (item: AnnouncementResponse) => void;
  onDelete: (item: AnnouncementResponse) => void;
}

const recipientsLabel = (a: AnnouncementResponse) => {
  const names = (a.recipients ?? []).map((r) => r.fullName ?? '').filter(Boolean);
  if (names.length === 0) return AUDIENCE_LABEL.SPECIFIC;
  const shown = names.slice(0, 2).join(', ');
  return names.length > 2 ? `${shown} +${names.length - 2}` : shown;
};

export default function AnnouncementList({ items, loading, canModify, onEdit, onDelete }: AnnouncementListProps) {
  if (loading) {
    return (
      <div className="space-y-3 p-4" aria-busy="true">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-24 animate-pulse rounded-xl bg-[#F4F6FB]" />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 px-4 py-14 text-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF0FF] text-[#2F5BEA]">
          <Megaphone size={20} aria-hidden="true" />
        </span>
        <p className="text-[14px] font-bold text-[#14213D]">No announcements yet</p>
        <p className="text-[12px] text-[#8A94A6]">Use “New announcement” to post the first one.</p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-[#F0F2F5]">
      {items.map((a) => {
        const when = formatEventDate(a.eventAt);
        const audience = String(a.audience ?? 'ALL');
        return (
          <li key={a.id} className="flex flex-col gap-3 p-5 transition hover:bg-slate-50/50 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-[14px] font-bold text-[#14213D]">{a.title}</h2>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    AUDIENCE_STYLE[audience] ?? 'bg-[#F4F6FB] text-[#5B6475]'
                  }`}
                >
                  {audience === 'SPECIFIC' ? recipientsLabel(a) : (AUDIENCE_LABEL[audience] ?? audience)}
                </span>
                {a.schoolWide && (
                  <span className="rounded-full bg-[#F4F6FB] px-2 py-0.5 text-[10px] font-bold text-[#5B6475]">All branches</span>
                )}
                {when && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF8E1] px-2 py-0.5 text-[10px] font-bold text-[#F57F17]">
                    <CalendarDays size={10} aria-hidden="true" />
                    {when}
                  </span>
                )}
              </div>
              <p className="mt-2 whitespace-pre-line text-[13px] leading-relaxed text-[#5B6475]">{a.content}</p>
              {a.createdByName && (
                <p className="mt-2 text-[11px] text-[#8A94A6]">Posted by {a.createdByName}</p>
              )}
            </div>
            {canModify(a) && (
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => onEdit(a)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E9F0] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#14213D] transition hover:bg-[#F8F9FA]"
              >
                <Pencil size={12} aria-hidden="true" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => onDelete(a)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#FFCDD2] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#C62828] transition hover:bg-[#FFEBEE]"
              >
                <Trash2 size={12} aria-hidden="true" />
                Delete
              </button>
            </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
