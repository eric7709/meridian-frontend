import type { BranchRecord, BranchRequest } from '@/features/branch';

/** A blank "Add branch" form. */
export const emptyBranchForm: BranchRequest = {
  name: '',
  code: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  state: '',
  country: 'Nigeria',
  principalId: undefined,
  active: true,
};

/** The form for an existing branch, with every blank filled in so inputs stay controlled. */
export const toBranchForm = (branch: BranchRecord): BranchRequest => ({
  name: branch.name,
  code: branch.code ?? '',
  phone: branch.phone ?? '',
  email: branch.email ?? '',
  address: branch.address ?? '',
  city: branch.city ?? '',
  state: branch.state ?? '',
  country: branch.country ?? 'Nigeria',
  principalId: branch.principalId,
  active: branch.active ?? true,
});

/** The text inputs of the branch form, in display order. */
export const BRANCH_TEXT_FIELDS = [
  ['name', 'Branch name'],
  ['code', 'Branch code'],
  ['phone', 'Phone number'],
  ['email', 'Email address'],
  ['address', 'Street address'],
  ['city', 'City'],
  ['state', 'State'],
  ['country', 'Country'],
] as const;

export const BRANCH_DELETE_HINT =
  "A branch that still has users, classes or other records can't be deleted. If it does, you'll be told what's left, and you can mark it inactive instead.";
