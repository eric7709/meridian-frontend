'use client';

import { useMemo } from 'react';
import { usePortalSubjects } from '@/features/portal/hooks/usePortalSubjects';
import type { TeacherSubject } from './subjectTypes';

export function useTeacherSubjects() {
  const query = usePortalSubjects();
  const data = useMemo<TeacherSubject[] | undefined>(() => query.data?.map((item) => ({
    id: item.assignmentId ?? 0,
    subject: item.subjectName ?? 'Subject',
    className: item.className ?? 'Class',
    studentCount: item.studentCount ?? 0,
    term: item.sessionLabel ?? '',
  })), [query.data]);
  return { ...query, data };
}
