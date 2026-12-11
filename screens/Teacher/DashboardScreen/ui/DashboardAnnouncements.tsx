'use client';

import { Megaphone } from 'lucide-react';
import type { AnnouncementResponse } from '@/features/announcement/types';
import Panel, { PanelState } from '../../shared/ui/Panel';
import { formatDate } from '../../shared/utils/format';

interface DashboardAnnouncementsProps {
  items: AnnouncementResponse[];
  isLoading: boolean;
  isError: boolean;
}

export default function DashboardAnnouncements({
  items,
  isLoading,
  isError,
}: DashboardAnnouncementsProps) {
  return (
    <Panel title="Announcements" subtitle="From the school office" icon={Megaphone} flush>
      {isLoading ? (
        <PanelState kind="loading" rows={3} />
      ) : isError ? (
        <PanelState kind="error" title="Could not load announcements" />
      ) : items.length === 0 ? (
        <PanelState kind="empty" icon={Megaphone} title="No announcements" message="New notices will appear here." />
      ) : (
        <ul className="space-y-3" style={{ padding: '0 24px 24px' }}>
          {items.map((item) => (
            <li key={item.id} className="rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] p-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-[13px] font-bold text-[#14213D]">{item.title}</h3>
                {(item.eventAt || item.createdAt) && (
                  <span className="shrink-0 rounded bg-[#FFF8E1] px-1.5 py-0.5 text-[10px] font-bold text-[#F57F17]">
                    {formatDate(item.eventAt ?? item.createdAt)}
                  </span>
                )}
              </div>
              <p className="mt-1.5 line-clamp-3 text-[12px] leading-relaxed text-[#5B6475]">{item.content}</p>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
