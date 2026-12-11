'use client';

import { useTeacherSubjects } from '../utils/useTeacherSubjects';
import SubjectsHeader from './SubjectsHeader';
import SubjectsSkeleton from './SubjectsSkeleton';
import SubjectsError from './SubjectsError';
import SubjectsEmpty from './SubjectsEmpty';
import SubjectGrid from './SubjectGrid';

export default function SubjectsScreen() {
  const { data, isPending, isError, error, refetch } = useTeacherSubjects();

  return (
    <div className="flex flex-col gap-4">
      <SubjectsHeader session={data?.[0]?.term || 'Current session'} />
      {isPending && <SubjectsSkeleton />}
      {isError && <SubjectsError message={error.message} onRetry={refetch} />}
      {data && data.length === 0 && <SubjectsEmpty />}
      {data && data.length > 0 && <SubjectGrid subjects={data} />}
    </div>
  );
}
