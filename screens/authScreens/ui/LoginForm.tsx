'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLogin } from '../utils/useLogin';
import { useAuthStore } from '../utils/useAuthStore';
import { loginSchema, type LoginFormValues } from '../utils/authSchema';
import { HOME_ROUTE, ROLE_COPY } from '../utils/authContent';
import type { UserRole } from '../utils/authTypes';
import Input from '@/shared/ui/Input';
import Button from '@/shared/ui/Button';
import PasswordField from './PasswordField';

interface LoginFormProps {
  role: UserRole;
}

export default function LoginForm({ role }: LoginFormProps) {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const { mutate, isPending, error } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { identifier: '', password: '', rememberMe: false },
  });

  const copy = ROLE_COPY[role];

  const onSubmit = (values: LoginFormValues) => {
    mutate(
      { identifier: values.identifier, password: values.password, role },
      {
        onSuccess: (user) => {
          setUser(user);
          router.push(HOME_ROUTE[user.role]);
        },
      },
    );
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-5"
    >
      {error && (
        <div
          role="alert"
          className="rounded-[10px] border border-[#F4C7C3] bg-[#FDECEA] px-3.5 py-3 text-sm text-[#B42318]"
        >
          {error.message}
        </div>
      )}

      <Input
        id="identifier"
        label={copy.identifierLabel}
        placeholder={copy.identifierPlaceholder}
        autoComplete="username"
        error={errors.identifier?.message}
        {...register('identifier')}
      />

      <PasswordField
        id="password"
        label="Password"
        placeholder="Enter your password"
        autoComplete="current-password"
        error={errors.password?.message}
        {...register('password')}
      />

      <div className="flex items-center justify-between text-sm">
        <label
          htmlFor="rememberMe"
          className="flex cursor-pointer items-center gap-2"
        >
          <input
            id="rememberMe"
            type="checkbox"
            className="h-[18px] w-[18px] accent-[#2F5BEA]"
            {...register('rememberMe')}
          />
          Remember me
        </label>
        <Link
          href="/forgot-password"
          className="font-medium text-[#2F5BEA] hover:underline"
        >
          Forgot password?
        </Link>
      </div>

      <Button type="submit" size="lg" fullWidth isLoading={isPending} loadingText="Signing in…">
        Sign in
      </Button>
    </form>
  );
}
