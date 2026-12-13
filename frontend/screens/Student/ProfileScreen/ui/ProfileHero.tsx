'use client';

import type { CSSProperties } from 'react';
import { BadgeCheck, Copy, GraduationCap, Mail } from 'lucide-react';
import { toast } from 'sonner';
import type { StudentResponse } from '@/features/student/types';
import { initials, titleCase } from './profileUtils';

// Layout is inline on purpose (same as the shared ProfileHeroCard): spacing and the avatar size
// must not depend on which utility classes the stylesheet happened to generate.
const STATUS_TONE: Record<string, { bg: string; color: string; ring: string }> = {
  ACTIVE: { bg: '#ECFDF5', color: '#047857', ring: '#A7F3D0' },
  GRADUATED: { bg: '#F0F9FF', color: '#0369A1', ring: '#BAE6FD' },
  SUSPENDED: { bg: '#FFFBEB', color: '#B45309', ring: '#FDE68A' },
};
const DEFAULT_TONE = { bg: '#F1F5F9', color: '#475569', ring: '#E2E8F0' };

const AVATAR = 96;
const OVERLAP = AVATAR / 2; // how far the avatar rides up into the banner

const chip: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  padding: '9px 14px',
  borderRadius: 12,
  border: '1px solid #E6E9F0',
  background: '#F8F9FC',
  fontSize: 12.5,
  fontWeight: 600,
  color: '#14213D',
};

export default function ProfileHero({ student }: { student: StudentResponse }) {
  const copy = async () => {
    if (!student.studentNo) return;
    try {
      await navigator.clipboard.writeText(student.studentNo);
      toast.success('Admission number copied');
    } catch {
      toast.error('Could not copy. Select the number and copy it by hand.');
    }
  };

  const tone = STATUS_TONE[student.status ?? ''] ?? DEFAULT_TONE;

  return (
    <section
      className="overflow-hidden rounded-2xl border border-[#E6E9F0] bg-white"
      style={{ boxShadow: '0 8px 30px rgba(20,33,61,0.07)' }}
    >
      {/* Banner */}
      <div style={{ height: 120, background: 'linear-gradient(120deg,#14213D 0%,#223a8f 55%,#2F5BEA 100%)' }} />

      {/* Body: generous padding all round */}
      <div style={{ padding: '0 28px 28px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 16,
            marginTop: -OVERLAP,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, minWidth: 0 }}>
            {/* Avatar */}
            <div
              style={{
                width: AVATAR,
                height: AVATAR,
                minWidth: AVATAR,
                flexShrink: 0,
                borderRadius: 28,
                border: '5px solid #fff',
                background: 'linear-gradient(145deg,#F2F5FF,#D9E2FF)',
                boxShadow: '0 10px 28px rgba(20,33,61,0.18)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 32,
                fontWeight: 800,
                color: '#2F5BEA',
              }}
            >
              {initials(student.userFullName)}
            </div>

            {/* Name + email start below the banner, never against its edge */}
            <div style={{ minWidth: 0, paddingTop: OVERLAP + 14 }}>
              <h2
                style={{ margin: 0, fontSize: 24, lineHeight: 1.2, fontWeight: 800, letterSpacing: '-0.02em', color: '#14213D', wordBreak: 'break-word' }}
              >
                {student.userFullName || 'Student'}
              </h2>
              <p style={{ margin: '6px 0 0', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#5B6475', wordBreak: 'break-all' }}>
                <Mail size={13} style={{ flexShrink: 0 }} />
                <span>{student.userEmail || 'No email on record'}</span>
              </p>
            </div>
          </div>

          {student.status && (
            <div style={{ paddingTop: OVERLAP + 14 }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 14px',
                  borderRadius: 999,
                  fontSize: 11.5,
                  fontWeight: 700,
                  background: tone.bg,
                  color: tone.color,
                  boxShadow: `inset 0 0 0 1px ${tone.ring}`,
                }}
              >
                <BadgeCheck size={13} />
                {titleCase(student.status)}
              </span>
            </div>
          )}
        </div>

        {/* Detail chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 24, paddingTop: 20, borderTop: '1px solid #F0F2F5' }}>
          <button type="button" onClick={copy} title="Copy admission number" style={{ ...chip, cursor: 'pointer' }}>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#8A94A6' }}>Admission no.</span>
            <span style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontWeight: 700, letterSpacing: '0.06em' }}>{student.studentNo || '—'}</span>
            <Copy size={13} color="#8A94A6" />
          </button>

          {student.currentClassName && (
            <span style={chip}>
              <GraduationCap size={14} color="#2F5BEA" />
              {student.currentClassName}
            </span>
          )}

          {student.departmentName && <span style={chip}>{student.departmentName} department</span>}

          {student.admissionYear && <span style={chip}>Admitted {student.admissionYear}</span>}
        </div>
      </div>
    </section>
  );
}