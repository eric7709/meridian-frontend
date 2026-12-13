import { Role } from "@/features";


export const ROLE_LABEL: Record<Role, string> = {
  TEACHER: 'Teacher',
  STUDENT: 'Student',
  ADMIN: 'Administrator',
  SUPERADMIN: 'Superadmin',
  PRINCIPAL: 'Principal',
  IT_SUPPORT: 'IT Support',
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
