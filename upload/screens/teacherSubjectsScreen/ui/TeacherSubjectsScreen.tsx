'use client';

import { useTeacherSubjects } from '../utils/useTeacherSubjects';
import { CURRENT_SESSION_LABEL } from '../utils/dummySubjects';
import SubjectsHeader from './SubjectsHeader';
import SubjectsSkeleton from './SubjectsSkeleton';
import SubjectsError from './SubjectsError';
import SubjectsEmpty from './SubjectsEmpty';
import SubjectGrid from './SubjectGrid';

export default function TeacherSubjectsScreen() {
  const { data, isPending, isError, error, refetch } = useTeacherSubjects();

  return (
    <div className="flex flex-col gap-5">
      <SubjectsHeader session={CURRENT_SESSION_LABEL} />
      {isPending && <SubjectsSkeleton />}
      {isError && <SubjectsError message={error.message} onRetry={refetch} />}
      {data && data.length === 0 && <SubjectsEmpty />}
      {data && data.length > 0 && <SubjectGrid subjects={data} />}
    </div>
  );
}
