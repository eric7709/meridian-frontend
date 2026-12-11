'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import Pagination from '../../shared/ui/Pagination';

const PAGE_SIZE = 10; // fixed for the teacher view

export default function StudentsPagination({ totalStudents }: { totalStudents: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;

  const updatePage = (next: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(next));
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <Pagination
      page={page}
      pageSize={PAGE_SIZE}
      totalItems={totalStudents}
      noun="students"
      onPageChange={updatePage}
    />
  );
}
