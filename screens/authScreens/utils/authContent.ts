import type { UserRole } from './authTypes';

export const SCHOOL_NAME = 'Meridian';

export const ROLE_COPY: Record<
  UserRole,
  { identifierLabel: string; identifierPlaceholder: string }
> = {
  student: {
    identifierLabel: 'Student ID or email',
    identifierPlaceholder: 'STU/2026/014',
  },
  teacher: {
    identifierLabel: 'Staff ID or email',
    identifierPlaceholder: 'TCH/2026/007',
  },
  admin: {
    identifierLabel: 'Admin ID or email',
    identifierPlaceholder: 'ADM/2026/001',
  },
};

export const HOME_ROUTE: Record<UserRole, string> = {
  student: '/student/results',
  teacher: '/teacher/subjects',
  admin: '/admin/dashboard',
};
