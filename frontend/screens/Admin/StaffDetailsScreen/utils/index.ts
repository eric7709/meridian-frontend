export const label = (value?: string) =>
  value ? value.toLowerCase().replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()) : '—';

export const initials = (name?: string) =>
  (name ?? '').split(' ').filter(Boolean).map((part) => part[0]).slice(0, 2).join('').toUpperCase();

export const formatDate = (value?: string) =>
  value ? new Date(value.length === 10 ? `${value}T00:00:00` : value).toLocaleDateString('en-GB') : '—';

export const LEAVE_STATUS_STYLES: Record<string, string> = {
  APPROVED: 'bg-[#E8F5E9] text-[#2E7D32]',
  REJECTED: 'bg-[#FFEBEE] text-[#C62828]',
  PENDING: 'bg-[#FFF8E1] text-[#B26A00]',
};
