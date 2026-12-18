import type { StaffResponse } from '@/features/staff';
import type { StudentResponse } from '@/features/student';

export type TransferTab = 'students' | 'staff';
export type ScreenTab = TransferTab | 'history';

export const PAGE_SIZE = 10;

/** One table row, whether it came from a student or a staff record. */
export interface TransferPerson {
  id: number;
  name: string;
  number: string;
  /** Current class for students, role for staff. */
  detail: string;
  branchId?: number;
  branchName?: string;
  /** Why this person can't be moved, if they can't. */
  blocked?: string;
}

export const fromStudent = (row: StudentResponse): TransferPerson => ({
  id: row.id as number,
  name: row.userFullName ?? '—',
  number: row.studentNo ?? '—',
  detail: row.currentClassName ?? 'No class',
  branchId: row.branchId,
  branchName: row.branchName,
});

export const fromStaff = (row: StaffResponse): TransferPerson => ({
  id: row.id as number,
  name: row.userFullName ?? '—',
  number: row.staffNo ?? '—',
  detail: String(row.staffRole ?? '—').replace(/_/g, ' '),
  branchId: row.branchId,
  branchName: row.branchName,
  blocked:
    String(row.staffRole) === 'PRINCIPAL' || !row.branchId ? 'Not tied to a single branch' : undefined,
});
