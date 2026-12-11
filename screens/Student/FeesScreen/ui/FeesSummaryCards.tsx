import { CheckCircle2, Receipt, Wallet, Landmark } from 'lucide-react';

const money = (v: number) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 2 }).format(v || 0);

interface Props {
  scopeLabel: string;
  expected: number | null;
  paid: number;
  balance: number | null;
  paymentCount: number;
  termLabel?: string;
}

export default function FeesSummaryCards({ scopeLabel, expected, paid, balance, paymentCount, termLabel }: Props) {
  const pct = expected && expected > 0 ? Math.min(100, Math.round((paid / expected) * 100)) : null;
  const cleared = balance != null && balance <= 0;
  const cards = [
    { title: termLabel ? `Fee · ${termLabel}` : 'Fee', value: expected != null ? money(expected) : '—', sub: expected != null ? 'Set by the school' : 'Choose a term to see the fee', icon: Landmark, accent: '#2F5BEA', tint: '#EEF2FF' },
    { title: 'Paid', value: money(paid), sub: scopeLabel, icon: CheckCircle2, accent: '#16A34A', tint: '#E8F7EE' },
    { title: 'Balance', value: balance != null ? money(Math.max(0, balance)) : '—', sub: balance == null ? 'No balance for this selection' : cleared ? 'Fully paid' : 'Still to pay', icon: Wallet, accent: cleared ? '#16A34A' : '#F59E0B', tint: cleared ? '#E8F7EE' : '#FFF6E0' },
    { title: 'Payments', value: String(paymentCount), sub: 'Recorded on your account', icon: Receipt, accent: '#8E44AD', tint: '#F5EEFB' },
  ];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.title} className="relative overflow-hidden rounded-2xl border border-[#E6E9F0] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.045)]">
            <div className="absolute left-0 top-0 h-full" style={{ width: 4, background: c.accent }} />
            <div className="flex items-center gap-3">
              <div className="flex shrink-0 items-center justify-center rounded-xl" style={{ width: 40, height: 40, background: c.tint, color: c.accent }}><c.icon size={18} /></div>
              <p className="text-[12px] font-semibold text-[#5B6475]">{c.title}</p>
            </div>
            <p className="mt-4 text-[24px] font-extrabold leading-none tracking-tight text-[#14213D]">{c.value}</p>
            <p className="mt-2 text-[11px] font-medium text-[#8A94A6]">{c.sub}</p>
          </div>
        ))}
      </div>
      {pct != null && (
        <div className="rounded-2xl border border-[#E6E9F0] bg-white p-4">
          <div className="mb-2 flex justify-between text-[11px] font-semibold text-[#5B6475]"><span>Payment progress</span><span>{pct}% paid</span></div>
          <div style={{ height: 10, borderRadius: 999, background: '#EEF1F6', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${pct}%`, borderRadius: 999, background: cleared ? '#16A34A' : '#2F5BEA' }} />
          </div>
        </div>
      )}
    </div>
  );
}
