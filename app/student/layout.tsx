import type { ReactNode } from 'react';
import AuthGate from '@/shared/layout/ui/AuthGate';

export default function StudentLayout({ children }: { children: ReactNode }) {
    return <AuthGate allowedRole="STUDENT">{children}</AuthGate>;
  
}
