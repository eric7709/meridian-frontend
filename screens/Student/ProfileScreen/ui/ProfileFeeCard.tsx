'use client';

import Link from 'next/link';
import { Wallet } from 'lucide-react';
import { useStudentFeeBalance } from '@/features/feePayment/hooks/useFeeBalances';
import ProfileCard from './ProfileCard';
import { money } from './profileUtils';

/** This term's fee at a glance, with a way straight to paying it. Hidden when no fee is set. */
export default function ProfileFeeCard() {
  const balance = useStudentFeeBalance(0);
  const data = balance.data;
  if (!data || data.expected == null) return null;
  const expected = data.expected;
  const paid = data.paid ?? 0;
  const left = data.balance ?? 0;
  const percent = expected > 0 ? Math.min(100, Math.round((paid / expected) * 100)) : 0;
  return (
    <ProfileCard title="School fees" icon={<Wallet size={15} />}>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">{left > 0 ? 'Balance to pay' : 'Status'}</p>
          <p className="mt-1 text-xl font-extrabold text-[#14213D]">{left > 0 ? money(left) : 'Paid in full'}</p>
        </div>
        <p className="text-[12px] font-semibold text-[#5B6475]">{percent}% paid</p>
      </div>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#F0F2F5]">
        <div className="h-full rounded-full bg-emerald-500 transition-all duration-700" style={{ width: `${percent}%` }} />
      </div>
      <p className="mt-2 text-[11px] text-[#8A94A6]">{money(paid)} of {money(expected)} this term</p>
      {left > 0 && <Link href="/student/fees" className="mt-4 inline-flex h-9 w-full items-center justify-center rounded-lg bg-[#2F5BEA] text-[12px] font-bold text-white transition hover:bg-[#2348c5]">Pay fees</Link>}
    </ProfileCard>
  );
}
