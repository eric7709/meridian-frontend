import TeacherUploadsScreen from '@/screens/teacherUploadScreen/ui/TeacherUploadsScreen';
import { Suspense } from 'react';

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <TeacherUploadsScreen />
    </Suspense>
  );
}