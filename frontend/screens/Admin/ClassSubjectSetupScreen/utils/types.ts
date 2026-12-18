/** How a class takes a subject: not at all, for everyone, or as a pick from an optional group. */
export type SubjectMode = 'none' | 'compulsory' | 'optional';
export type DraftSubjectGroup = { name: string; requiredSelections: number; subjectIds: number[] };
export type SubjectOption = { id?: number; name?: string; code?: string };
