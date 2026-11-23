'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { UserRole } from '../utils/authTypes';
import AuthLogo from './AuthLogo';
import RoleToggle from './RoleToggle';
import LoginForm from './LoginForm';
import AuthDemoHint from './AuthDemoHint';

export default function AuthFormPanel() {
  const [role, setRole] = useState<UserRole>('student');

  return (
    <section className="flex flex-1 items-center justify-center bg-white px-6 py-12 sm:px-12">
      <div className="flex w-full max-w-[400px] flex-col gap-6">
        <div className="lg:hidden">
          <AuthLogo />
        </div>

        <div>
          <h1 className="text-[28px] font-bold">Sign in</h1>
          <p className="mt-1.5 text-sm text-[#5B6475]">
            Choose your role to continue.
          </p>
        </div>

        <RoleToggle value={role} onChange={setRole} />
        <LoginForm key={role} role={role} />
        <AuthDemoHint role={role} />

        <p className="text-center text-sm text-[#5B6475]">
          New here?{' '}
          <Link
            href="/register"
            className="font-medium text-[#2F5BEA] hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </section>
  );
}
