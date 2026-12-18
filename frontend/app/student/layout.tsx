import type { ReactNode } from 'react';
import './premium.css';
import AuthGate from '@/shared/layout/ui/AuthGate';

export default function StudentLayout({ children }: { children: ReactNode }) {
    return <AuthGate allowedRole="STUDENT"><div className="student-portal">{children}</div></AuthGate>;
  
}
