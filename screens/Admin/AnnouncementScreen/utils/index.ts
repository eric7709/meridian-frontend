import type { AnnouncementAudience } from '@/features/announcement/types';

export const AUDIENCE_OPTIONS: { value: AnnouncementAudience; label: string }[] = [
  { value: 'ALL', label: 'Everyone' },
  { value: 'TEACHER', label: 'Teachers' },
  { value: 'STUDENT', label: 'Students' },
];

export const AUDIENCE_LABEL: Record<string, string> = {
  ALL: 'Everyone',
  TEACHER: 'Teachers',
  STUDENT: 'Students',
  SPECIFIC: 'Specific people',
};

export const AUDIENCE_STYLE: Record<string, string> = {
  ALL: 'bg-[#EAF0FF] text-[#2F5BEA]',
  TEACHER: 'bg-[#E8F5E9] text-[#2E7D32]',
  STUDENT: 'bg-[#FFF3E0] text-[#E65100]',
  SPECIFIC: 'bg-[#F3E8FF] text-[#7E22CE]',
};

export const formatEventDate = (value?: string) => {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  const date = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const hasTime = d.getHours() !== 0 || d.getMinutes() !== 0;
  const time = hasTime ? d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : '';
  return time ? `${date}, ${time}` : date;
};

/** Backend LocalDateTime string -> value for <input type="datetime-local">. */
export const toInputValue = (value?: string) => (value ? value.slice(0, 16) : '');

/** <input type="datetime-local"> value -> backend LocalDateTime string. */
export const fromInputValue = (value: string) => (value ? `${value}:00` : undefined);
