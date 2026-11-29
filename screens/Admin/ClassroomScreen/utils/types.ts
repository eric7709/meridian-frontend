export type Level = 'JSS1' | 'JSS2' | 'JSS3' | 'SS1' | 'SS2' | 'SS3';

export interface ClassRoom {
  id: number;
  createdAt: string;
  updatedAt: string;
  name: string;
  level: Level;
  arm: string;
  formTeacherId: number | null;
  sessionId: number;
  sessionLabel: string;
  formTeacherName: string | null;
}
