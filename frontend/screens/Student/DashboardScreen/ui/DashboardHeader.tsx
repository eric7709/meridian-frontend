"use client"
import Link from 'next/link';
import { ArrowRight, CalendarDays, GraduationCap, Hash, Wallet } from 'lucide-react';
import { usePortalMe } from '@/features/portal/hooks/usePortalMe';
import { isHeadPost, sectionLabel, useMyPrefectPosts } from '@/features/prefect';
import PrefectMark from '@/shared/prefect/ui/PrefectMark';
import { useTimetableSlotForClass } from '@/features/timetableSlot/hooks/useTimetableSlotForClass';

// Inline styles are used for the banner on purpose: the gradient and white text must never
// depend on a utility class being generated, otherwise the banner turns white-on-white.
const BANNER_BG = 'linear-gradient(135deg, #102A68 0%, #1745A5 55%, #2563EB 100%)';

const Chip = ({ icon: Icon, children }: { icon: typeof Hash; children: React.ReactNode }) => (
  <span
    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold"
    style={{ background: 'rgba(255,255,255,0.16)', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.22)' }}
  >
    <Icon size={12} />
    {children}
  </span>
);

// Head Boy / Head Girl: a solid gold chip so it reads as the top post, not just another label.
const HeadChip = ({ title, section }: { title: string; section: string }) => (
  <span
    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[12px] font-extrabold uppercase tracking-wide"
    style={{
      background: 'linear-gradient(135deg, #FFE69A 0%, #F5B301 100%)',
      color: '#4A3200',
      border: '1px solid #FFD25A',
      boxShadow: '0 4px 14px rgba(245,179,1,0.35)',
    }}
  >
    <PrefectMark title={title} size={15} />
    {title}
    <span className="font-semibold normal-case tracking-normal" style={{ opacity: 0.75 }}>· {section}</span>
  </span>
);

export default function DashboardHeader() {
  const { data: student } = usePortalMe();
  const { data: posts = [] } = useMyPrefectPosts();
  const isHead = posts.some((post) => isHeadPost(post.title));
  const { data: timetable } = useTimetableSlotForClass(student?.currentClassId);
  const today = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date()).toUpperCase();
  const classesToday = timetable?.filter((slot) => slot.dayOfWeek === today).length ?? 0;
  const firstName = student?.userFullName?.split(' ')[0];

  return (
    <div
      className="relative overflow-hidden rounded-2xl p-6 sm:p-7"
      style={{ background: BANNER_BG, color: '#FFFFFF', boxShadow: '0 14px 34px rgba(23,69,165,0.22)' }}
    >
      <div
        className="pointer-events-none absolute"
        style={{ right: -60, top: -70, width: 240, height: 240, borderRadius: '50%', border: '30px solid rgba(255,255,255,0.07)' }}
      />
      <div
        className="pointer-events-none absolute"
        style={{ right: 120, bottom: -90, width: 180, height: 180, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }}
      />

      {isHead && (
        <div className="pointer-events-none absolute" style={{ right: 150, top: 10, opacity: 0.13, transform: 'rotate(-12deg)' }} aria-hidden="true">
          <PrefectMark title="Head Boy" size={120} />
        </div>
      )}

      <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        <div className="min-w-0">
          <p className="text-[12px] font-semibold uppercase tracking-widest" style={{ color: '#BFD3FF' }}>Student dashboard</p>
          <h1 className="mt-1 text-[28px] font-extrabold tracking-tight" style={{ color: '#FFFFFF' }}>
            {firstName ? `Welcome back, ${firstName}` : 'Welcome back'}
            {isHead && (
              <span className="ml-2 inline-block align-[-3px]" title="Head of school">
                <PrefectMark title="Head Boy" size={26} />
              </span>
            )}
          </h1>
          <p className="mt-1 text-[13px]" style={{ color: '#DCE7FF' }}>
            You have {classesToday} {classesToday === 1 ? 'class' : 'classes'} scheduled for today. Keep up the good work!
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {posts.map((post) =>
              isHeadPost(post.title) ? (
                <HeadChip key={post.id} title={post.title} section={sectionLabel(post.section)} />
              ) : (
                <span
                  key={post.id}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold"
                  style={{ background: 'rgba(255,255,255,0.16)', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.22)' }}
                >
                  <PrefectMark title={post.title} size={12} />
                  {post.title} · {sectionLabel(post.section)}
                </span>
              ),
            )}
            {student?.currentClassName && <Chip icon={GraduationCap}>{student.currentClassName}</Chip>}
            {student?.studentNo && <Chip icon={Hash}>{student.studentNo}</Chip>}
            <Chip icon={CalendarDays}>{new Intl.DateTimeFormat('en-GB', { dateStyle: 'full' }).format(new Date())}</Chip>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <Link
            href="/student/fees"
            className="flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2.5 text-[12px] font-bold transition hover:opacity-90"
            style={{ background: 'rgba(255,255,255,0.16)', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.3)' }}
          >
            <Wallet size={14} />
            School fees
          </Link>
          <Link
            href="/student/results"
            className="flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2.5 text-[12px] font-bold shadow-sm transition hover:opacity-95"
            style={{ background: '#FFFFFF', color: '#1745A5' }}
          >
            View all results
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
