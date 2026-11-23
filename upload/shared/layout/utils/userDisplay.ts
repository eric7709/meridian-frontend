import type { UserRole } from '@/screens/authScreens/utils/authTypes';


export const ROLE_LABEL: Record<UserRole, string> = {
  teacher: 'Teacher',
  student: 'Student',
  admin: 'Administrator', // <-- Add this line
};

// ... rest of your file (getInitials, etc.)
export function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}
