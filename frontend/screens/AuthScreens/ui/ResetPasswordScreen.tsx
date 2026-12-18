'use client';

import Link from 'next/link';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useAuthResetPassword } from '@/features';
import AuthBrandPanel from './AuthBrandPanel';
import Button from '@/shared/ui/Button';
import PasswordField from './PasswordField';

const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Za-z]/, 'Password must contain a letter')
      .regex(/[0-9]/, 'Password must contain a number'),
    confirmPassword: z.string().min(1, 'Confirm your new password'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  });

type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;

interface ResetPasswordScreenProps {
  token: string;
}

export default function ResetPasswordScreen({ token }: ResetPasswordScreenProps) {
  const { mutate, isPending, isSuccess, error } = useAuthResetPassword();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });

  const onSubmit = (values: ResetPasswordValues) => {
    mutate({ token, newPassword: values.password });
  };

  return (
    <main className="flex min-h-screen bg-white font-sans text-[#14213D]">
      <AuthBrandPanel />
      <section className="flex flex-1 items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-[#14213D]">Reset your password</h1>
            <p className="mt-1 text-sm text-[#5B6475]">
              Choose a new password for your account.
            </p>
          </div>

          {!token ? (
            <div
              role="alert"
              className="rounded-lg border border-[#F4C7C3] bg-[#FDECEA] p-3 text-sm text-[#B42318]"
            >
              This reset link is missing its token. Request a new reset link to continue.
              <p className="mt-3">
                <Link href="/forgot-password" className="font-medium underline">
                  Request another link
                </Link>
              </p>
            </div>
          ) : isSuccess ? (
            <div
              role="status"
              className="rounded-lg border border-[#B7E4C7] bg-[#F0FFF4] p-3 text-sm text-[#216E39]"
            >
              Your password has been updated.{' '}
              <Link href="/login" className="font-semibold underline">
                Sign in
              </Link>{' '}
              with your new password.
            </div>
          ) : (
            <>
              {error && (
                <div
                  role="alert"
                  className="mb-5 rounded-lg border border-[#F4C7C3] bg-[#FDECEA] p-3 text-sm text-[#B42318]"
                >
                  {error.message}
                </div>
              )}
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                <PasswordField
                  id="password"
                  label="New password"
                  placeholder="At least 8 characters, including a number"
                  autoComplete="new-password"
                  error={errors.password?.message}
                  {...register('password')}
                />
                <PasswordField
                  id="confirmPassword"
                  label="Confirm new password"
                  placeholder="Enter your new password again"
                  autoComplete="new-password"
                  error={errors.confirmPassword?.message}
                  {...register('confirmPassword')}
                />
                <Button
                  type="submit"
                  size="lg"
                  fullWidth
                  isLoading={isPending}
                  loadingText="Updating password…"
                >
                  Reset password
                </Button>
              </form>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
