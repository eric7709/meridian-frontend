import type { UserRole } from './authTypes';

/**
 * Development-only logins created by the backend's DataSeeder (meridian.seed.enabled=true).
 * They do not exist in a real deployment. See SEEDED-CREDENTIALS.md.
 */
export interface DummyUser {
  id: string;
  role: UserRole;
  fullName: string;
  identifier: string;
  email: string;
  password: string;
}

export const DUMMY_USERS: DummyUser[] = [
  { id: 'adm-1', role: 'ADMIN', fullName: 'Adaeze Obi', identifier: 'admin@meridian.test', email: 'admin@meridian.test', password: 'Password@123' },
  { id: 'tch-1', role: 'TEACHER', fullName: 'Chinedu Bello', identifier: 'teacher@meridian.test', email: 'teacher@meridian.test', password: 'Password@123' },
  { id: 'stu-1', role: 'STUDENT', fullName: 'Amaka Nwosu', identifier: 'student1@meridian.test', email: 'student1@meridian.test', password: 'Password@123' },
];
