'use client';

import { Sparkles } from 'lucide-react';
import { usePortalMe } from '@/features/portal/hooks/usePortalMe';
import { isHeadPost, sectionLabel, useMyPrefectPosts } from '@/features/prefect';
import { SCHOOL_NAME } from '@/screens/AuthScreens/utils/authContent';
import PrefectMark from '@/shared/prefect/ui/PrefectMark';

// Inline styles for the gold-on-navy look, so it never depends on generated utility classes.
const CARD_BG = 'linear-gradient(120deg, #0F1B3D 0%, #1B2F66 60%, #243B7A 100%)';

/** Dedicated dashboard section for the Head Boy / Head Girl. Renders nothing for everyone else. */
export default function HeadPrefectCard() {
  const { data: posts = [] } = useMyPrefectPosts();
  const { data: student } = usePortalMe();
  const head = posts.find((post) => isHeadPost(post.title));
  if (!head) return null;

  return (
    <section
      aria-label={head.title}
      className="relative overflow-hidden rounded-2xl p-5 sm:p-6"
      style={{ background: CARD_BG, border: '2px solid #F5B301', boxShadow: '0 12px 30px rgba(15,27,61,0.28)' }}
    >
      <div className="pointer-events-none absolute -right-6 -top-8 opacity-[0.12]" style={{ transform: 'rotate(14deg)' }} aria-hidden="true">
        <PrefectMark title={head.title} size={170} />
      </div>

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center">
        <div
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full"
          style={{ background: 'rgba(245,179,1,0.14)', border: '2px solid rgba(245,179,1,0.6)' }}
        >
          <PrefectMark title={head.title} size={34} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest" style={{ color: '#FFD25A' }}>
            <Sparkles size={12} aria-hidden="true" /> Head of the student body
          </p>
          <h2 className="mt-1 text-[24px] font-extrabold uppercase tracking-wide" style={{ color: '#F5B301' }}>
            {head.title}
          </h2>
          <p className="mt-0.5 text-[13px]" style={{ color: '#DCE7FF' }}>
            {student?.userFullName ? `${student.userFullName} · ` : ''}
            {sectionLabel(head.section)} section · {SCHOOL_NAME}
          </p>
        </div>
      </div>
    </section>
  );
}
