import type { Role } from '@/features';
import {
  FileText,
  Users,
  User,
  Settings,
  Shield,
  LayoutDashboard,
  CheckCircle,
  BarChart3,
  Database,
  Calendar,
  Activity,
  Wrench,
  BookOpen,
  School,
  Building2,
  UserPlus,
} from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

export const NAV_ITEMS: Record<Role, NavItem[]> = {
  TEACHER: [
    { label: 'Dashboard',    href: '/teacher/dashboard', icon: LayoutDashboard },
    { label: 'My subjects',  href: '/teacher/subjects',  icon: FileText },
    { label: 'My students',  href: '/teacher/students',  icon: Users },
    { label: 'Timetable',    href: '/teacher/timetable', icon: Calendar },
    { label: 'Results',      href: '/teacher/results',   icon: BarChart3 },
  ],

  STUDENT: [
    { label: 'Dashboard', href: '/student/dashboard', icon: LayoutDashboard },
    { label: 'Results',   href: '/student/results',   icon: BarChart3 },
    { label: 'Profile',   href: '/student/profile',   icon: User },
  ],

  ADMIN: [
    // Overview
    { label: 'Dashboard',          href: '/admin/dashboard',     icon: LayoutDashboard },

    // Onboarding
    { label: 'Enrollment',         href: '/admin/enrollment',    icon: UserPlus },
    { label: 'Student Directory',  href: '/admin/students',      icon: Users },
    { label: 'Staff Directory',    href: '/admin/staff',         icon: Shield },

    // Academic setup
    { label: 'Classrooms',         href: '/admin/classrooms',    icon: School },
    { label: 'Departments',        href: '/admin/departments',   icon: Building2 },
    { label: 'Subjects',           href: '/admin/subjects',      icon: BookOpen },
    { label: 'Assign Staffs',      href: '/admin/assign-staffs', icon: FileText },
    { label: 'Timetable',          href: '/admin/timetable',     icon: Calendar },

    // Results
    { label: 'Results Portal',     href: '/admin/results',       icon: Database },

    // System
    { label: 'System Settings',    href: '/admin/settings',      icon: Settings },
  ],

  IT_SUPPORT: [
    { label: 'Dashboard',      href: '/it-support/dashboard',     icon: LayoutDashboard },
    { label: 'User Accounts',  href: '/it-support/users',         icon: Users },
    { label: 'Audit Logs',     href: '/it-support/audit-logs',    icon: Activity },
    { label: 'System Health',  href: '/it-support/system-health', icon: Wrench },
    { label: 'Settings',       href: '/it-support/settings',      icon: Settings },
  ],
};