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
  Wallet,
  Megaphone,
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
    { label: 'Attendance',   href: '/teacher/attendance', icon: Users },
    { label: 'Timetable',    href: '/teacher/timetable', icon: Calendar },
    { label: 'Results',      href: '/teacher/results',   icon: BarChart3 },
  ],

  STUDENT: [
    { label: 'Dashboard', href: '/student/dashboard', icon: LayoutDashboard },
    { label: 'Results',   href: '/student/results',   icon: BarChart3 },
    { label: 'Subject registration', href: '/student/subject-selection', icon: BookOpen },
    { label: 'Profile',   href: '/student/profile',   icon: User },
    { label: 'School fees', href: '/student/fees', icon: Wallet },
  ],

  ADMIN: [
    // Overview
    { label: 'Dashboard',          href: '/admin/dashboard',     icon: LayoutDashboard },

    // Onboarding
    { label: 'Enrollment',         href: '/admin/enrollment',    icon: UserPlus },
    { label: 'Student Directory',  href: '/admin/students',      icon: Users },
    { label: 'Staff Directory',    href: '/admin/staff',         icon: Shield },
    { label: 'Prefects',           href: '/admin/prefects',      icon: Users },
    { label: 'Fee Management',     href: '/admin/fees',          icon: Wallet },

    // Academic setup
    { label: 'Classrooms',         href: '/admin/classrooms',    icon: School },
    { label: 'Departments',        href: '/admin/departments',   icon: Building2 },
    { label: 'Subjects',           href: '/admin/subjects',      icon: BookOpen },
    { label: 'Class Subject Setup', href: '/admin/class-subjects', icon: BookOpen },
    { label: 'Assign Staffs',      href: '/admin/assign-staffs', icon: FileText },
    { label: 'Timetable',          href: '/admin/timetable',     icon: Calendar },

    // Results
    { label: 'Results Portal',     href: '/admin/results',       icon: Database },

    // Communication
    { label: 'Announcements',      href: '/admin/announcements', icon: Megaphone },

    // System
    { label: 'My Profile',         href: '/admin/profile',       icon: User },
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