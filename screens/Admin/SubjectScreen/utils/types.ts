// Subject feature types — mirrors SubjectResponse / SubjectRequest / SubjectSearchParams

export const SubjectLevel_VALUES = ['JSS', 'SS', 'ALL'] as const;
export type SubjectLevel = (typeof SubjectLevel_VALUES)[number];

export interface SubjectRequest {
  name: string;
  code: string;
  level: SubjectLevel;
  departmentId: number;
}

export interface SubjectResponse {
  id: number;
  createdAt: string;
  updatedAt: string;
  name: string;
  code: string;
  level: SubjectLevel;
  departmentId: number;
  departmentName?: string;
}

export interface SubjectSearchParams {
  search?: string;
  level?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: 'asc' | 'desc';
}
