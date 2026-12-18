'use client';

import { Building2 } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import type { Branch } from '@/features/branch/types';
import { useIsSuperAdmin } from '@/features/auth/hooks/useIsSuperAdmin';
import SearchableSelect from './SearchableSelect';

interface BranchSelectProps {
  /** The chosen branch id, or '' for none / school-wide. */
  value: string;
  onChange: (branchId: string) => void;
  /** Adds an "All branches" option for records that may belong to every branch (e.g. announcements). */
  allowAll?: boolean;
  allLabel?: string;
  label?: string;
  required?: boolean;
  error?: string;
  hint?: string;
}

/**
 * Searchable branch picker for create forms. Renders nothing unless the signed-in user is a superadmin:
 * a branch admin always creates records in their own branch, so there is nothing for them to choose.
 */
export default function BranchSelect({
  value,
  onChange,
  allowAll = false,
  allLabel = 'All branches',
  label = 'Branch',
  required = !allowAll,
  error,
  hint,
}: BranchSelectProps) {
  const isSuperAdmin = useIsSuperAdmin();
  // This picker must always search the complete branch directory. Passing branchId: null
  // prevents the Axios interceptor from inheriting the top-nav branch selection.
  const branches = useQuery({
    queryKey: ['branches', 'all-for-picker'],
    enabled: isSuperAdmin,
    staleTime: 5 * 60 * 1000,
    queryFn: async (): Promise<Branch[]> => {
      const { data } = await axiosInstance.get<Branch[]>(apiPath('/branches'), { branchId: null });
      return data;
    },
  });
  if (!isSuperAdmin) return null;

  const options = [
    ...(allowAll ? [{ value: '', label: allLabel }] : []),
    ...(branches.data ?? []).map((branch) => ({ value: String(branch.id), label: branch.name })),
  ];

  return (
    <div>
      <SearchableSelect
        label={label}
        icon={<Building2 size={12} className="text-[#2F5BEA]" />}
        options={options}
        value={value}
        onChange={onChange}
        selectedText={branches.data?.find((branch) => String(branch.id) === value)?.name}
        placeholder={branches.isPending ? 'Loading branches…' : allowAll ? allLabel : 'Select a branch…'}
        searchPlaceholder="Search branches…"
        required={required}
        error={error}
      />
      {hint && !error && <p className="mt-1 text-[11px] text-[#8A94A6]">{hint}</p>}
    </div>
  );
}
