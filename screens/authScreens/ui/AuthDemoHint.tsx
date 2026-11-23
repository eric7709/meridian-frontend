import { DUMMY_USERS } from '../utils/dummyUsers';
import type { UserRole } from '../utils/authTypes';

export default function AuthDemoHint({ role }: { role: UserRole }) {
  if (process.env.NODE_ENV === 'production') return null;

  const user = DUMMY_USERS.find((item) => item.role === role);
  if (!user) return null;

  return (
    <p className="rounded-lg bg-[#F4F5F7] px-3 py-2 text-[13px] text-[#5B6475]">
      Demo login:{' '}
      <span className="font-semibold text-[#14213D]">{user.identifier}</span> /{' '}
      <span className="font-semibold text-[#14213D]">{user.password}</span>
    </p>
  );
}
