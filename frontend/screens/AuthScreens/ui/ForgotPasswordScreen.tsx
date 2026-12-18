'use client';

import Link from 'next/link';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useAuthForgotPassword } from '@/features';
import AuthBrandPanel from './AuthBrandPanel';
import Button from '@/shared/ui/Button';
import Input from '@/shared/ui/Input';

const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Enter a valid email address'),
});

type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordScreen() {
  const { mutate, data, isPending, error } = useAuthForgotPassword();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = (values: ForgotPasswordValues) => {
    mutate(values);
    reset();
  };

  return (
    <main className="flex min-h-screen bg-white font-sans text-[#14213D]">
      <AuthBrandPanel />
      <section className="flex flex-1 items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-[#14213D]">Forgot password?</h1>
            <p className="mt-1 text-sm text-[#5B6475]">
              Enter the email address associated with your account and we’ll send you a reset link.
            </p>
          </div>

          {data && (
            <div
              role="status"
              className="mb-5 rounded-lg border border-[#B7E4C7] bg-[#F0FFF4] p-3 text-sm text-[#216E39]"
            >
              <p>{data.message || 'If that email belongs to an account, a reset link has been sent.'}</p>
              {data.resetLink && (
                <p className="mt-2">
                  <a className="font-medium underline" href={data.resetLink}>
                    Continue to reset password
                  </a>
                </p>
              )}
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-lg border border-[#F4C7C3] bg-[#FDECEA] p-3 text-sm text-[#B42318]"
            >
              {error.message}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            <Input
              id="email"
              type="email"
              label="Email address"
              placeholder="Enter your email"
              autoComplete="email"
              error={errors.email?.message}
              {...register('email')}
            />
            <Button
              type="submit"
              size="lg"
              fullWidth
              isLoading={isPending}
              loadingText="Sending link…"
            >
              Send reset link
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-[#5B6475]">
            Remembered your password?{' '}
            <Link href="/login" className="font-medium text-[#2F5BEA] hover:underline">
              Back to sign in
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
