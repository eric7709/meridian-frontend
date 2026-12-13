'use client';

import { CreditCard, ReceiptText, UserCheck, UserX } from 'lucide-react';

interface Props {
  collected: number;
  /** Number of payment records (part payments each count). */
  recorded: number;
  studentsPaid: number | undefined;
  studentsUnpaid: number | undefined;
  studentsPartPaid: number | undefined;
  outstanding: number | undefined;
  /** Students in classes with no fee set for the term; they can be neither paid nor unpaid. */
  studentsWithoutFee: number | undefined;
  /** Paid / unpaid need a term; without one they show a dash. */
  hasTerm: boolean;
}

const money = (value: number) =>
  new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 2 }).format(value || 0);

export default function FeeManagementStats(props: Props) {
  const count = (value: number | undefined) => (props.hasTerm && value != null ? value.toLocaleString() : '—');
  const stats = [
    { title: 'Fees Collected', value: money(props.collected), description: 'Total money received', icon: CreditCard, iconBg: 'bg-emerald-50 text-emerald-600' },
    { title: 'Fees Recorded', value: props.recorded.toLocaleString(), description: 'Payments entered, part payments included', icon: ReceiptText, iconBg: 'bg-blue-50 text-blue-600' },
    {
      title: 'Students Paid', value: count(props.studentsPaid), icon: UserCheck, iconBg: 'bg-purple-50 text-purple-600',
      description: props.hasTerm ? 'Paid in full for the term' : 'Choose a term to see this',
    },
    {
      title: 'Students Unpaid', value: count(props.studentsUnpaid), icon: UserX, iconBg: 'bg-amber-50 text-amber-600',
      description: props.hasTerm
        ? `${(props.studentsPartPaid ?? 0).toLocaleString()} part-paid · ${money(props.outstanding ?? 0)} outstanding`
        : 'Choose a term to see this',
    },
  ];

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.title} className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-[12px] font-medium text-[#5B6475]">{stat.title}</p>
              <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${stat.iconBg}`}><stat.icon size={16} /></div>
            </div>
            <p className="mt-2 text-2xl font-extrabold text-[#14213D]">{stat.value}</p>
            <p className="mt-2 text-[11px] font-medium text-[#8A94A6]">{stat.description}</p>
          </div>
        ))}
      </div>
      {props.hasTerm && (props.studentsWithoutFee ?? 0) > 0 && (
        <p className="rounded-lg bg-amber-50 px-3 py-2 text-[11px] text-amber-800">
          {props.studentsWithoutFee} student(s) are in classes with no fee set for this term, so they are not counted as paid or unpaid. Use “Set fees” to add the missing amounts.
        </p>
      )}
    </div>
  );
}
