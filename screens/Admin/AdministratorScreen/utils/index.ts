import type { Role, UserResponse } from '@/features/user';

/** The edit form: only what an administrator account lets you change. */
export interface AdministratorForm {
  fullName: string;
  email: string;
}

export const toAdministratorForm = (admin: UserResponse): AdministratorForm => ({
  fullName: admin.fullName ?? '',
  email: admin.email ?? '',
});

export const roleLabel = (role?: Role): string => (role === 'SUPERADMIN' ? 'Superadmin' : 'Branch admin');

export const ADMINISTRATOR_COLUMNS = ['Administrator', 'Login ID', 'Email', 'Role', 'Status', 'Created', 'Actions'] as const;

export const ADMINISTRATOR_DELETE_HINT =
  'If this account is still linked to staff or other school records, the server will prevent deletion and recommend deactivating it instead.';

export const formatDate = (iso?: string): string =>
  iso ? new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '—';
