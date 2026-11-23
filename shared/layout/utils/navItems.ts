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
  UploadCloud,
  Calendar
} from 'lucide-react';
import type { UserRole } from '@/screens/authScreens/utils/authTypes';

export interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

export const NAV_ITEMS: Record<UserRole, NavItem[]> = {
  teacher: [
    { label: 'Dashboard', href: '/teacher/dashboard', icon: LayoutDashboard },
    { label: 'My subjects', href: '/teacher/subjects', icon: FileText },
    { label: 'My students', href: '/teacher/students', icon: Users },
    { label: 'Timetable', href: '/teacher/timetable', icon: Calendar }, // <-- Add this
    { label: 'Results', href: '/teacher/results', icon: BarChart3 },
  ],
  student: [
    { label: 'Dashboard', href: '/student/dashboard', icon: LayoutDashboard },
    { label: 'Results', href: '/student/results', icon: BarChart3 },
    { label: 'Profile', href: '/student/profile', icon: User },
  ],
  admin: [
    { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'All Results', href: '/admin/results', icon: Database },
    { label: 'Pending Approvals', href: '/admin/results/pending', icon: CheckCircle },
    { label: 'Student Directory', href: '/admin/students', icon: Users },
    { label: 'Staff Directory', href: '/admin/staff', icon: Shield },
    { label: 'System Settings', href: '/admin/settings', icon: Settings },
  ],
};