import type { AnnouncementAudience } from '@/features/announcement/types';

export const AUDIENCE_OPTIONS: { value: AnnouncementAudience; label: string }[] = [
  { value: 'ALL', label: 'Everyone' },
  { value: 'TEACHER', label: 'Teachers' },
  { value: 'STUDENT', label: 'Students' },
  { value: 'PREFECTS', label: 'Prefects only' },
  { value: 'CLASS_CAPTAINS', label: 'Class captains only' },
  { value: 'STUDENT_LEADERS', label: 'Class captains & prefects' },
];

export const AUDIENCE_LABEL: Record<string, string> = {
  ALL: 'Everyone',
  TEACHER: 'Teachers',
  STUDENT: 'Students',
  SPECIFIC: 'Specific people',
  PREFECTS: 'Prefects',
  CLASS_CAPTAINS: 'Class captains',
  STUDENT_LEADERS: 'Captains & prefects',
};

export const AUDIENCE_STYLE: Record<string, string> = {
  ALL: 'bg-[#EAF0FF] text-[#2F5BEA]',
  TEACHER: 'bg-[#E8F5E9] text-[#2E7D32]',
  STUDENT: 'bg-[#FFF3E0] text-[#E65100]',
  SPECIFIC: 'bg-[#F3E8FF] text-[#7E22CE]',
  PREFECTS: 'bg-[#FFF8E1] text-[#B26A00]',
  CLASS_CAPTAINS: 'bg-[#E0F7FA] text-[#00838F]',
  STUDENT_LEADERS: 'bg-[#FCE4EC] text-[#AD1457]',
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
