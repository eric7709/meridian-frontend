'use client';

import { Megaphone } from 'lucide-react';
import { useAnnouncementFeed } from '@/features/announcement/hooks/useAnnouncementFeed';

export default function DashboardAnnouncements() {
  const { data, isPending, isError } = useAnnouncementFeed();
  return (
    <div className="rounded-2xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="mb-4 flex items-center gap-2.5">
        <div className="flex items-center justify-center rounded-lg bg-[#FFF6E0] text-[#F59E0B]" style={{ width: 34, height: 34 }}><Megaphone size={16} /></div>
        <h2 className="text-[14px] font-bold text-[#14213D]">School announcements</h2>
      </div>
      {isPending ? <p className="text-sm text-slate-500">Loading announcements…</p>
        : isError ? <p role="alert" className="text-sm text-red-600">Announcements could not be loaded.</p>
        : !data?.length ? <p className="text-sm text-slate-500">There are no current announcements.</p>
        : (
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-3">
            {data.map((ann) => (
              <article key={ann.id} className="rounded-xl border border-[#E6E9F0] bg-[#FAFBFD] p-4" style={{ borderLeft: '4px solid #2F5BEA' }}>
                <div className="mb-1.5 flex items-start justify-between gap-2">
                  <p className="text-[13px] font-bold text-[#14213D]">{ann.title}</p>
                  {ann.eventAt && <time dateTime={ann.eventAt} className="whitespace-nowrap rounded-full bg-[#EEF2FF] px-2 py-0.5 text-[10px] font-bold text-[#2F5BEA]">{new Date(ann.eventAt).toLocaleDateString()}</time>}
                </div>
                <p className="text-[12px] leading-relaxed text-[#5B6475]">{ann.content}</p>
              </article>
            ))}
          </div>
        )}
    </div>
  );
}
