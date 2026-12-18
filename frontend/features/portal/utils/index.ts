// Portal query keys are split by resource to prevent unrelated portal endpoints
// from sharing cached responses when their filters happen to match.
export const portalKeys = {
  all: ["portal"] as const,
  me: () => ["portal", "me"] as const,
  fees: () => ["portal", "fees"] as const,
  enrollments: () => ["portal", "enrollments"] as const,
  history: () => ["portal", "history"] as const,
  reports: () => ["portal", "reports"] as const,
  attendance: (params?: object) => ["portal", "attendance", params ?? {}] as const,
  results: (params?: object) => ["portal", "results", params ?? {}] as const,
  historyFor: (id: number, params?: object) => ["portal", "historyFor", id, params ?? {}] as const,
  subjectHistory: (id: number) => ["portal", "subjectHistory", id] as const,
  teacherStudents: (params?: object) => ["portal", "teacherStudents", params ?? {}] as const,
  teacherSubjects: (params?: object) => ["portal", "teacherSubjects", params ?? {}] as const,
  teacherResultSheets: (params?: object) => ["portal", "teacherResultSheets", params ?? {}] as const,
};
