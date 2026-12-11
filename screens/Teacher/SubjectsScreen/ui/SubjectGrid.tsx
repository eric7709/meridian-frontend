import type { TeacherSubject } from '../utils/subjectTypes';
import SubjectCard from './SubjectCard';

export default function SubjectGrid({ subjects }: { subjects: TeacherSubject[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {subjects.map((subject) => (
        <li key={subject.id}>
          <SubjectCard subject={subject} />
        </li>
      ))}
    </ul>
  );
}
