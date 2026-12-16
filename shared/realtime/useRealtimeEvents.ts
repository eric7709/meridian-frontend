'use client';

import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import type { NotificationResponse } from '@/features/notification';
import { useAuthStore } from '@/features/auth/hooks/useAuthStore';

const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080';

/** Which cached data each server event makes stale. Keys are the first part of the query key. */
const STALE_ON: Record<string, string[]> = {
  notification: ['notification'],
  announcement: ['announcement'],
  'fee-payment': ['feePayment', 'portal', 'dashboard'],
  'term-changed': ['term', 'schoolSettings', 'timetableSlot', 'portal', 'dashboard', 'enrollment', 'feePayment'],
};

type Handler = (event: string, data: unknown) => void;

/** Reads one SSE stream until it ends. Uses fetch (not EventSource) so the Authorization header can be sent. */
async function readStream(token: string, signal: AbortSignal, onEvent: Handler): Promise<number> {
  const response = await fetch(`${baseURL}${apiPath('/realtime/stream')}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: 'text/event-stream' },
    signal,
  });
  if (!response.ok || !response.body) return response.status;
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return 0;
    buffer += decoder.decode(value, { stream: true });
    let end: number;
    while ((end = buffer.search(/\r?\n\r?\n/)) !== -1) {
      const block = buffer.slice(0, end);
      buffer = buffer.slice(end).replace(/^\r?\n\r?\n/, '');
      let name = 'message';
      const data: string[] = [];
      for (const line of block.split(/\r?\n/)) {
        if (line.startsWith('event:')) name = line.slice(6).trim();
        else if (line.startsWith('data:')) data.push(line.slice(5).trimStart());
      }
      if (!data.length) continue; // a heartbeat comment
      try { onEvent(name, JSON.parse(data.join('\n'))); } catch { onEvent(name, data.join('\n')); }
    }
  }
}

/**
 * Keeps one live connection to the server while the user is signed in. Events refresh the screens
 * that show the changed data, so a new notification, a confirmed payment or a new term appears
 * without a reload. If the connection drops it reconnects with a growing pause; a 401 first triggers
 * the normal token refresh.
 */
export function useRealtimeEvents() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const controller = new AbortController();
    let attempt = 0;

    const onEvent: Handler = (event, data) => {
      if (event === 'ready') { attempt = 0; return; }
      const roots = STALE_ON[event];
      if (roots) {
        void queryClient.invalidateQueries({ predicate: (q) => roots.includes(String(q.queryKey[0])) });
      }
      if (event === 'notification') {
        const n = data as NotificationResponse;
        toast(n.title, { description: n.message });
      }
      if (event === 'announcement') {
        const a = data as { action?: string; title?: string | null; createdById?: number | null };
        const me = useAuthStore.getState().user?.id;
        // the person who posted it already sees it; everyone else gets a pop-up for new ones
        if (a.action === 'created' && a.title && (me == null || Number(me) !== a.createdById)) {
          toast('New announcement', { description: a.title });
        }
      }
      if (event === 'term-changed') {
        toast.info('A new term has started.');
      }
    };

    // Browsers allow only ~6 open connections per server. A stream in every tab would use them up and
    // starve ordinary requests (the "couldn't verify your session" screen), so one tab holds the
    // stream and hands events to the others through a BroadcastChannel.
    const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('meridian-realtime') : null;
    if (channel) channel.onmessage = (message) => onEvent(message.data.event, message.data.data);
    const relay: Handler = (event, data) => {
      onEvent(event, data);
      channel?.postMessage({ event, data });
    };

    const streamLoop = async () => {
      while (!controller.signal.aborted) {
        const token = localStorage.getItem('token');
        if (!token) return;
        let status = 0;
        try {
          status = await readStream(token, controller.signal, relay);
        } catch {
          if (controller.signal.aborted) return;
        }
        if (status === 401) {
          // expired access token: any normal request refreshes it through the axios interceptor
          try { await axiosInstance.get(apiPath('/notifications/unread-count')); } catch { return; }
        }
        attempt += 1;
        await new Promise((resolve) => setTimeout(resolve, Math.min(30_000, 1_000 * 2 ** Math.min(attempt, 5))));
      }
    };

    const run = async () => {
      if (navigator.locks) {
        // the tab that gets the lock is the leader; when it closes, the next tab takes over
        await navigator.locks.request('meridian-realtime-stream', { signal: controller.signal }, streamLoop).catch(() => undefined);
      } else {
        await streamLoop();
      }
    };
    void run();

    return () => {
      controller.abort();
      channel?.close();
    };
  }, [queryClient]);
}
