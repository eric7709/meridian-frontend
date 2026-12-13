'use client';

import Pagination from '../../shared/ui/Pagination';

interface UploadsPaginationProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export default function UploadsPagination({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
}: UploadsPaginationProps) {
  return (
    <Pagination
      page={currentPage}
      pageSize={pageSize}
      totalItems={totalItems}
      noun="result sheets"
      onPageChange={onPageChange}
    />
  );
}
