import { Role } from "@/features";


export const ROLE_LABEL: Record<Role, string> = {
  TEACHER: 'Teacher',
  STUDENT: 'Student',
  ADMIN: 'Administrator', // <-- Add this line
  IT_SUPPORT: 'IT Support', // <-- Add this line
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
