import type { StudentResponse } from '@/features/student/types';
import { initials } from './profileUtils';

/** A digital school ID: what the student would show at the gate. Pure display, no actions. */
export default function ProfileIdCard({ student, sessionLabel }: { student: StudentResponse; sessionLabel?: string }) {
  return (
    <section style={{ borderRadius: 18, padding: 20, color: '#fff', background: 'linear-gradient(135deg,#0B1530 0%,#1F3A93 60%,#3B6CF0 100%)', boxShadow: '0 12px 32px rgba(20,33,61,0.25)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', right: -50, top: -60, width: 190, height: 190, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.25), rgba(255,255,255,0) 65%)' }} />
      <div style={{ position: 'relative' }}>
        <p style={{ margin: 0, fontSize: 9.5, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)' }}>Meridian International Schools</p>
        <p style={{ margin: '2px 0 0', fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.55)' }}>Student identity card</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 18 }}>
          <div style={{ width: 62, height: 62, borderRadius: 18, background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 800 }}>{initials(student.userFullName)}</div>
          <div style={{ minWidth: 0 }}>
            <p style={{ margin: 0, fontSize: 16, fontWeight: 800, lineHeight: 1.2, wordBreak: 'break-word' }}>{student.userFullName}</p>
            <p style={{ margin: '3px 0 0', fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>{student.currentClassName || 'Class not assigned'}</p>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginTop: 20 }}>
          <div>
            <p style={{ margin: 0, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)' }}>Admission no.</p>
            <p style={{ margin: '3px 0 0', fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 15, fontWeight: 700, letterSpacing: '0.08em' }}>{student.studentNo || '—'}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ margin: 0, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)' }}>Session</p>
            <p style={{ margin: '3px 0 0', fontSize: 13, fontWeight: 700 }}>{sessionLabel || '—'}</p>
          </div>
        </div>
        <div aria-hidden style={{ marginTop: 18, height: 30, borderRadius: 4, opacity: 0.85, background: 'repeating-linear-gradient(90deg,#fff 0 2px,transparent 2px 4px,#fff 4px 5px,transparent 5px 9px,#fff 9px 12px,transparent 12px 14px)' }} />
      </div>
    </section>
  );
}
