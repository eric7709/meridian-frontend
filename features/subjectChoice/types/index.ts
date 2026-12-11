export interface SubjectChoiceItem { id: number; name: string; code?: string | null }
export interface SubjectChoiceGroup { id?: number; name: string; requiredSelections: number; subjects: SubjectChoiceItem[] }
export interface SubjectChoiceConfig { classId: number; compulsorySubjects: SubjectChoiceItem[]; groups: SubjectChoiceGroup[] }
export interface SubjectChoiceConfigRequest { compulsorySubjectIds: number[]; groups: { name: string; requiredSelections: number; subjectIds: number[] }[] }
export interface StudentSubjectChoices extends SubjectChoiceConfig { enrollmentId: number; className: string; sessionLabel: string; submitted: boolean; selectedSubjectIds: number[] }
