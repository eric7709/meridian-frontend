import type { UserRole } from './authTypes';

export interface DummyUser {
  id: string;
  role: UserRole;
  fullName: string;
  identifier: string;
  email: string;
  password: string;
}

export const DUMMY_USERS: DummyUser[] = [
  {
    id: 'stu-1',
    role: 'student',
    fullName: 'Chioma Okafor',
    identifier: 'STU/2026/014',
    email: 'chioma@example.com',
    password: 'password123',
  },
  {
    id: 'tch-1',
    role: 'teacher',
    fullName: 'Mr. Adeyemi',
    identifier: 'TCH/2026/007',
    email: 'adeyemi@example.com',
    password: 'password123',
  },
];
