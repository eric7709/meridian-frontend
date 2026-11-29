import type { TeacherSubject } from '../utils/subjectTypes';
import SubjectCard from './SubjectCard';

interface SubjectGridProps {
  subjects: TeacherSubject[];
}

export default function SubjectGrid({ subjects }: SubjectGridProps) {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {subjects.map((subject) => (
        <li key={subject.id}>
          <SubjectCard subject={subject} />
        </li>
      ))}
    </ul>
  );
}
