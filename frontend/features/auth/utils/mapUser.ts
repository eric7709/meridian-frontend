// features/auth/utils/mapUser.ts
import type { UserResponse } from '@/features/user/types';
import { Role_VALUES } from '@/features/user/types';
import type { AuthUser } from '@/features/user';

/** SUPERADMIN, SUPER_ADMIN, "super admin", "super-admin" ... all mean the same thing. */
const SUPER_ADMIN_ROLE = /^super[\s_-]?admin$/i;

/** The backend may flag a superadmin by role, or by a separate boolean on an ADMIN account. */
type RawUser = UserResponse & { superAdmin?: boolean; isSuperAdmin?: boolean; superadmin?: boolean };

export function toAuthUser(response: UserResponse): AuthUser {
  const raw = response as RawUser;

  // Only an id and a role are truly required to build a session.
  if (raw.id == null) throw new Error('Login succeeded but the server returned no user ID.');
  if (!raw.role) throw new Error('Login succeeded but the server returned no role for this account.');

  const roleText = String(raw.role).trim();
  const flaggedSuper = SUPER_ADMIN_ROLE.test(roleText) || raw.superAdmin === true || raw.isSuperAdmin === true || raw.superadmin === true;
  const role = (SUPER_ADMIN_ROLE.test(roleText) ? 'ADMIN' : roleText.toUpperCase()) as AuthUser['role'];

  // A role the portal has no pages for would otherwise fail silently after sign-in.
  if (!(Role_VALUES as readonly string[]).includes(role)) {
    throw new Error(`This account's role (${roleText}) is not supported by the portal.`);
  }

  // Seeded or service accounts may have no email or display name; fall back instead of blocking sign-in.
  const identifier = raw.identifier ?? '';
  return {
    id: String(raw.id),
    fullName: raw.fullName || identifier || raw.email || 'User',
    email: raw.email || identifier,
    role,
    ...(!flaggedSuper && raw.branchId != null ? { branchId: Number(raw.branchId) } : {}),
    ...(flaggedSuper && { superAdmin: true }),
  };
}
