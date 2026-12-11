// Shared helpers for the admin result review screen.

export interface GradeBand {
  grade: string;
  label: string;
  min: number;
  style: string;
  bar: string;
}

// Grade colours mirror the grading scale shown to teachers (red = fail).
export const GRADES: GradeBand[] = [
  { grade: 'A1', label: 'Excellent', min: 70, style: 'bg-[#E8F5E9] text-[#2E7D32]', bar: 'bg-[#43A047]' },
  { grade: 'B2', label: 'Very Good', min: 60, style: 'bg-[#E3F2FD] text-[#1565C0]', bar: 'bg-[#1E88E5]' },
  { grade: 'C3', label: 'Good', min: 50, style: 'bg-[#FFF8E1] text-[#F57F17]', bar: 'bg-[#FBC02D]' },
  { grade: 'D4', label: 'Fair', min: 45, style: 'bg-[#FFF3E0] text-[#E65100]', bar: 'bg-[#FB8C00]' },
  { grade: 'E5', label: 'Poor', min: 40, style: 'bg-[#FFEBEE] text-[#C62828]', bar: 'bg-[#EF5350]' },
  { grade: 'F9', label: 'Fail', min: 0, style: 'bg-[#FFCDD2] text-[#B71C1C]', bar: 'bg-[#C62828]' },
];

export const PASS_MARK = 40;

export const gradeFor = (total?: number | null): GradeBand | null =>
  total == null ? null : GRADES.find((g) => total >= g.min) ?? GRADES[GRADES.length - 1];

export const STATUS_STYLE: Record<string, string> = {
  PENDING: 'bg-[#FFF8E1] text-[#F57F17]',
  APPROVED: 'bg-[#E8F5E9] text-[#2E7D32]',
  REJECTED: 'bg-[#FFEBEE] text-[#C62828]',
  DRAFT: 'bg-[#F4F6FB] text-[#5B6475]',
};

export type RosterFilter = 'all' | 'scored' | 'notScored';

export const initials = (name?: string) =>
  (name || '?')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

/** Shared card surface so every block on the page matches. */
export const CARD = 'rounded-2xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]';
