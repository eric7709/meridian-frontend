// screens/authPages/utils/mapUser.ts
import type { UserResponse } from '@/features/user/types';
import { AuthUser } from '@/screens/AuthScreens/utils/authTypes';

export function toAuthUser(response: UserResponse): AuthUser {
  // ✅ Fail loudly if the backend sends bad data
  if (response.id == null) {
    throw new Error('Login succeeded but backend returned no user ID');
  }
  if (!response.fullName) {
    throw new Error('Login succeeded but backend returned no fullName');
  }
  if (!response.email) {
    throw new Error('Login succeeded but backend returned no email');
  }
  if (!response.role) {
    throw new Error('Login succeeded but backend returned no role');
  }

  return {
    id: String(response.id),
    fullName: response.fullName,
    email: response.email,
    role: response.role,
  };
}