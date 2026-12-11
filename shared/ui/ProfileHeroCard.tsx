import type { ReactNode } from 'react';

interface Props {
  name: string;
  email?: string;
  initials: string;
  /** Small status pill on the right of the name, e.g. "Active". */
  badge?: ReactNode;
  /** Small line above the name, e.g. "Student" or "Administrator". */
  eyebrow?: string;
  /** Chips under the name: admission number, class, department... */
  children?: ReactNode;
}

/**
 * The premium profile header: a layered banner, an avatar that overlaps it, and a row of detail chips.
 * Sizes and spacing are inline styles on purpose, so the layout never depends on which utility
 * classes the stylesheet happened to generate.
 */
export default function ProfileHeroCard({ name, email, initials, badge, eyebrow, children }: Props) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#E6E9F0] bg-white shadow-[0_8px_30px_rgba(20,33,61,0.07)]">
      {/* banner */}
      <div style={{ position: 'relative', height: 140, background: 'linear-gradient(115deg,#0B1530 0%,#14213D 30%,#1F3A93 68%,#3B6CF0 100%)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.18, backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '34px 34px' }} />
        <div style={{ position: 'absolute', right: -60, top: -90, width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.28), rgba(255,255,255,0) 65%)' }} />
        <div style={{ position: 'absolute', left: '34%', bottom: -120, width: 260, height: 260, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,140,255,0.45), rgba(99,140,255,0) 65%)' }} />
        <p style={{ position: 'absolute', right: 24, top: 20, margin: 0, fontSize: 10, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.65)' }}>Meridian International Schools</p>
      </div>

      <div style={{ padding: '0 28px 26px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, marginTop: -52 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 20, minWidth: 0 }}>
            <div style={{ position: 'relative', flexShrink: 0 }}>
              <div style={{ width: 108, height: 108, borderRadius: 30, border: '5px solid #fff', background: 'linear-gradient(145deg,#F2F5FF,#D9E2FF)', boxShadow: '0 10px 28px rgba(20,33,61,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, fontWeight: 800, letterSpacing: '0.02em', color: '#2F5BEA' }}>
                {initials}
              </div>
              <span style={{ position: 'absolute', right: 4, bottom: 4, width: 18, height: 18, borderRadius: '50%', background: '#22C55E', border: '3px solid #fff' }} />
            </div>
            <div style={{ minWidth: 0, paddingBottom: 6 }}>
              {eyebrow && <p style={{ margin: 0, fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#2F5BEA' }}>{eyebrow}</p>}
              <h2 style={{ margin: '4px 0 0', fontSize: 28, lineHeight: 1.15, fontWeight: 800, letterSpacing: '-0.02em', color: '#14213D', wordBreak: 'break-word' }}>{name}</h2>
              {email && <p style={{ margin: '6px 0 0', fontSize: 13, color: '#5B6475', wordBreak: 'break-all' }}>{email}</p>}
            </div>
          </div>
          {badge && <div style={{ paddingBottom: 8 }}>{badge}</div>}
        </div>

        {children && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 24, paddingTop: 20, paddingBottom: 2, borderTop: '1px solid #F0F2F5' }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

/** A chip for the row under the name. */
export function HeroChip({ children, mono, onClick, title }: { children: ReactNode; mono?: boolean; onClick?: () => void; title?: string }) {
  const style = { display: 'inline-flex', alignItems: 'center', gap: 8, padding: '9px 14px', borderRadius: 12, border: '1px solid #E6E9F0', background: '#F8F9FC', fontSize: 12.5, fontWeight: 600, color: '#14213D', fontFamily: mono ? 'ui-monospace, SFMono-Regular, Menlo, monospace' : undefined, letterSpacing: mono ? '0.06em' : undefined } as const;
  return onClick
    ? <button type="button" onClick={onClick} title={title} style={{ ...style, cursor: 'pointer' }}>{children}</button>
    : <span style={style}>{children}</span>;
}
