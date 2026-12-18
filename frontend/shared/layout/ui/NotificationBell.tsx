'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bell, CheckCheck } from 'lucide-react';
import {
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotifications,
  useUnreadNotificationCount,
} from '@/features/notification';
import type { NotificationResponse } from '@/features/notification';

const ago = (iso: string) => {
  const minutes = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.round(hours / 24)}d ago`;
};

export default function NotificationBell() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const unread = useUnreadNotificationCount();
  const list = useNotifications(open);
  const markRead = useMarkNotificationRead();
  const markAll = useMarkAllNotificationsRead();
  const count = unread.data ?? 0;

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  const openItem = (item: NotificationResponse) => {
    if (!item.read) markRead.mutate(item.id);
    setOpen(false);
    if (item.linkUrl) router.push(item.linkUrl);
  };

  return (
    <div ref={box} className="relative">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-label={count ? `${count} unread notifications` : 'Notifications'} className="relative flex h-9 w-9 items-center justify-center rounded-full text-[#5B6475] transition-colors hover:bg-[#F4F5F7]">
        <Bell size={18} />
        {count > 0 && <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF4D4D] px-1 text-[9px] font-bold text-white ring-2 ring-white">{count > 9 ? '9+' : count}</span>}
      </button>
      {open && (
        <div className="absolute right-0 top-11 z-50 w-[340px] overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_12px_40px_rgba(20,33,61,0.15)]">
          <div className="flex items-center justify-between border-b border-[#E6E9F0] px-4 py-3">
            <p className="text-[13px] font-bold text-[#14213D]">Notifications</p>
            {count > 0 && <button type="button" onClick={() => markAll.mutate()} className="flex items-center gap-1 text-[11px] font-semibold text-[#2F5BEA] hover:underline"><CheckCheck size={12} />Mark all read</button>}
          </div>
          <div className="max-h-[360px] overflow-y-auto">
            {list.isPending ? <p className="p-6 text-center text-xs text-[#8A94A6]">Loading…</p> :
              !list.data?.data.length ? <p className="p-6 text-center text-xs text-[#8A94A6]">You have no notifications.</p> :
                list.data.data.map((item) => (
                  <button key={item.id} type="button" onClick={() => openItem(item)} className={`block w-full border-b border-[#F0F2F5] px-4 py-3 text-left transition hover:bg-slate-50 ${item.read ? '' : 'bg-[#F5F8FF]'}`}>
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[12px] font-bold text-[#14213D]">{item.title}</p>
                      <span className="shrink-0 text-[10px] text-[#8A94A6]">{ago(item.createdAt)}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] leading-4 text-[#5B6475]">{item.message}</p>
                  </button>
                ))}
          </div>
        </div>
      )}
    </div>
  );
}
