'use client';

import { useQuery } from '@tanstack/react-query';
import { Award } from 'lucide-react';
import { apiPath } from '@/features/common/utils';
import axiosInstance from '@/shared/utils/axiosInstance';

export default function CaptainBadge() {
  const mine = useQuery({
    queryKey: ['class-captains', 'me'],
    queryFn: async () => (await axiosInstance.get<{ role?: string; className?: string }>(apiPath('/class-captains/me'))).data,
  });
  if (!mine.data?.role) return null;
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-[12px] font-bold text-amber-800">
      <Award size={16} /> {mine.data.role} · {mine.data.className}
    </p>
  );
}
