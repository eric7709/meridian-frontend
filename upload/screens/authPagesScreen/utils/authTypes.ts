export type UserRole = 'student' | 'teacher' | 'admin';

export interface LoginRequest {
  identifier: string;
  password: string;
  role: UserRole;
}

export interface AuthUser {
  id: string;
  role: UserRole;
  fullName: string;
  identifier: string;
}
