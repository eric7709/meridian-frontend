import { Role } from "@/features";

export const SCHOOL_NAME = 'Meridian International Schools';
export const SCHOOL_SHORT_NAME = 'Meridian Intl. Schools';

export const HOME_ROUTE: Record<Role, string> = {
  STUDENT: '/student/dashboard',
  TEACHER: '/teacher/dashboard',
  ADMIN: '/admin/dashboard',
  IT_SUPPORT: '/it-support/dashboard',
};

export const ROLE_LABEL: Record<Role, string> = {
  STUDENT: 'Student',
  TEACHER: 'Teacher',
  ADMIN: 'Administrator',
  IT_SUPPORT: 'IT Support',
};

export const PORTAL_LABEL: Record<Role, string> = {
  STUDENT: 'Student Portal',
  TEACHER: 'Teacher Portal',
  ADMIN: 'Admin Portal',
  IT_SUPPORT: 'IT Support Portal',
};

export const HELP_ROUTE: Record<Role, string> = {
  STUDENT: '/student/help',
  TEACHER: '/teacher/help',
  ADMIN: '/admin/help',
  IT_SUPPORT: '/it-support/help',
};