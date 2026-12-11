import type { SubjectResponse as ApiSubject } from '@/features/subject';

export type SubjectLevel = 'JSS' | 'SS' | 'ALL';

/** A subject row from the API, narrowed to the fields the admin UI always renders. */
export type SubjectResponse = ApiSubject & {
  id: number;
  name: string;
  code: string;
  level: string;
  /** Not sent by the API: the screen fills it in from the departments list. */
  departmentName?: string;
};

export const isSubject = (s: ApiSubject): s is SubjectResponse =>
  s.id != null && s.name != null && s.code != null && s.level != null;
