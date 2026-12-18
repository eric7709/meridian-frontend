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
  const stats = [
    { title: 'Total fee', value: expected != null ? money(expected) : '—', sub: expected != null ? 'Set by the school' : 'Choose a term' },
    { title: 'Paid', value: money(paid), sub: termLabel ?? scopeLabel },
    { title: 'Payments', value: String(paymentCount), sub: 'On your account' },
  ];

  return (
    <section className="sp-card overflow-hidden">
      <div className="px-6 py-7 text-white sm:px-8" style={{ background: 'linear-gradient(135deg, #0F1B33 0%, #1C2F63 60%, #2F5BEA 130%)' }}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
              Outstanding balance{termLabel ? ` · ${termLabel}` : ''}
            </p>
            <p className="mt-2 text-[36px] font-extrabold leading-none tracking-tight tabular-nums">
              {balance != null ? money(Math.max(0, balance)) : '—'}
            </p>
          </div>
          {balance != null && (
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold">
              {cleared ? 'Fully paid' : 'Payment due'}
            </span>
          )}
        </div>
        {pct != null && (
          <div className="mt-6">
            <div className="h-1.5 overflow-hidden rounded-full bg-white/15">
              <div className="h-full rounded-full" style={{ width: `${pct}%`, background: cleared ? '#4ADE80' : '#E9C46A' }} />
            </div>
            <p className="mt-2 text-[11px] text-white/70">{pct}% of this term’s fee paid</p>
          </div>
        )}
      </div>
      <div className="grid divide-y divide-[#EEF0F5] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {stats.map((stat) => (
          <div key={stat.title} className="px-6 py-4 sm:px-8">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#98A2B3]">{stat.title}</p>
            <p className="mt-1.5 text-[20px] font-bold tabular-nums text-[#0F1B33]">{stat.value}</p>
            <p className="mt-0.5 text-[11px] text-[#98A2B3]">{stat.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
