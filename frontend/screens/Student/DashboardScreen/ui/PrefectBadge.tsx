'use client';

import { useQuery } from '@tanstack/react-query';
import { Crown, ShieldCheck } from 'lucide-react';
import { apiPath } from '@/features/common/utils';
import axiosInstance from '@/shared/utils/axiosInstance';

export default function PrefectBadge() {
  const mine = useQuery({
    queryKey: ['prefects', 'me'],
    queryFn: async () => (await axiosInstance.get<{ id: number; title: string; section: string }[]>(apiPath('/prefects/me'))).data,
  });
  return (
    <>
      {mine.data?.map((post) => {
        // Head Boy and Head Girl are the highest posts, so they get their own badge.
        const head = /^head (boy|girl)$/i.test(post.title);
        const Icon = head ? Crown : ShieldCheck;
        return (
          <p key={post.id} className={head
            ? 'inline-flex items-center gap-2.5 rounded-xl border-2 border-amber-300 bg-gradient-to-r from-[#14213D] to-[#2B3F6B] px-5 py-3 text-[14px] font-extrabold uppercase tracking-wide text-amber-300 shadow-lg'
            : 'inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-[12px] font-bold text-indigo-800'}>
            <Icon size={head ? 20 : 16} />
            {head ? post.title : `${post.title} · ${post.section === 'JUNIOR' ? 'Junior' : 'Senior'}`}
          </p>
        );
      })}
    </>
  );
}
