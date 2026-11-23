'use client';

import { useQuery } from '@tanstack/react-query';
import { DUMMY_TEACHER_SUBJECTS } from './dummySubjects';
import type { TeacherSubject } from './subjectTypes';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Dummy implementation. Replace the body with an inlined axios call
// to the Spring Boot endpoint when it is ready.
async function fetchTeacherSubjects(): Promise<TeacherSubject[]> {
  await wait(600);
  return DUMMY_TEACHER_SUBJECTS;
}

export function useTeacherSubjects() {
  return useQuery<TeacherSubject[], Error>({
    queryKey: ['teacher-subjects'],
    queryFn: fetchTeacherSubjects,
  });
}
