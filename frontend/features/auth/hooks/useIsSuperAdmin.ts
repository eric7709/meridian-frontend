import { useAuthStore } from './useAuthStore';

/** Superadmins sign in with the ADMIN role plus a `superAdmin` flag (see `toAuthUser`). */
export const useIsSuperAdmin = (): boolean =>
  useAuthStore((state) => Boolean((state.user as { superAdmin?: boolean } | null)?.superAdmin));
