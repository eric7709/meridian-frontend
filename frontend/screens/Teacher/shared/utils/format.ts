import type { DayOfWeek } from '@/features/timetableSlot/types';

export const DAYS: { key: DayOfWeek; label: string }[] = [
  { key: 'MONDAY', label: 'Monday' },
  { key: 'TUESDAY', label: 'Tuesday' },
  { key: 'WEDNESDAY', label: 'Wednesday' },
  { key: 'THURSDAY', label: 'Thursday' },
  { key: 'FRIDAY', label: 'Friday' },
];

/** "08:30:00" -> "08:30" */
export const hhmm = (time?: string) => (time ? time.slice(0, 5) : '--:--');

/** "08:30" -> minutes since midnight, or null when the value is unusable. */
export const toMinutes = (time?: string): number | null => {
  if (!time) return null;
  const [h, m] = time.split(':').map(Number);
  return Number.isFinite(h) && Number.isFinite(m) ? h * 60 + m : null;
};

/** The school week runs Monday to Friday; weekends fall forward to Monday. */
export function lessonDay(now: Date): { key: DayOfWeek; label: string; isToday: boolean } {
  const index = now.getDay(); // 0 = Sunday
  if (index >= 1 && index <= 5) {
    const day = DAYS[index - 1];
    return { ...day, isToday: true };
  }
  return { ...DAYS[0], isToday: false };
}

export function greeting(now: Date): string {
  const hour = now.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export const termLabel = (name?: string) =>
  name === 'FIRST'
    ? 'First Term'
    : name === 'SECOND'
      ? 'Second Term'
      : name === 'THIRD'
        ? 'Third Term'
        : name || 'Term';

export const formatDate = (iso?: string) =>
  iso
    ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : '';

export const initials = (name?: string) =>
  (name ?? '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('') || '?';
