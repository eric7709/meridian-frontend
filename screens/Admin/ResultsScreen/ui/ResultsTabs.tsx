'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const TABS = [
  { href: '/admin/results', label: 'All results' },
  { href: '/admin/results/pending', label: 'Pending approval' },
];

/** Both result pages list sheets with a single View action; approve, reject and download live on the review page. */
export default function ResultsTabs() {
  const pathname = usePathname();
  return (
    <div className="flex gap-1 border-b border-[#E6E9F0]">
      {TABS.map((tab) => (
        <Link key={tab.href} href={tab.href} className={`border-b-2 px-3 pb-2 text-[12px] font-bold transition ${pathname === tab.href ? 'border-[#2F5BEA] text-[#2F5BEA]' : 'border-transparent text-[#8A94A6] hover:text-[#14213D]'}`}>
          {tab.label}
        </Link>
      ))}
    </div>
  );
}
