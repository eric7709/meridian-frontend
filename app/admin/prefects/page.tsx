import { Suspense } from 'react';
import PrefectScreen from '@/screens/Admin/PrefectScreen/ui/PrefectScreen';

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PrefectScreen />
    </Suspense>
  );
}
