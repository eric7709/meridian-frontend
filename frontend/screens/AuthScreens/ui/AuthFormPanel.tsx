'use client';

import Link from 'next/link';
import { useLoginForm } from "@/features/auth/hooks/useLoginForm";
import { describeLoginError } from "@/features/auth/utils/loginError";

export default function AuthFormPanel() {
  const { form, onSubmit, isPending, error } = useLoginForm();
  const { register, formState: { errors } } = form;
  const failure = error ? describeLoginError(error) : null;

  return (
    <div className="flex flex-1 items-center justify-center p-6 lg:p-12">
      <form onSubmit={onSubmit} className="w-full max-w-md space-y-5">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#14213D]">Welcome back</h1>
          <p className="mt-1 text-sm text-[#5B6475]">Please enter your details to sign in.</p>
        </div>

        {/* API Error Display */}
        {failure && (
          <div role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-600 border border-red-200">
            <p>{failure.message}</p>
            {failure.detail && <p className="mt-1 break-all text-[11px] text-red-400">{failure.detail}</p>}
          </div>
        )}

        {/* Identifier Input */}
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-[#14213D]">ID or Email</label>
          <input
            {...register('identifier')}
            placeholder="Enter your ID or email"
            className="h-11 w-full rounded-lg border border-[#E6E9F0] px-4 text-sm outline-none focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
          />
          {errors.identifier && (
            <p className="mt-1 text-xs text-red-500">{errors.identifier.message}</p>
          )}
        </div>

        {/* Password Input */}
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-[#14213D]">Password</label>
          <input
            type="password"
            {...register('password')}
            placeholder="••••••••"
            className="h-11 w-full rounded-lg border border-[#E6E9F0] px-4 text-sm outline-none focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
          />
          {errors.password && (
            <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>
          )}
        </div>

        {/* Remember Me */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="rememberMe"
            {...register('rememberMe')}
            className="h-4 w-4 rounded border-[#C9D1E3] text-[#2F5BEA] focus:ring-[#2F5BEA]"
          />
          <label htmlFor="rememberMe" className="text-sm text-[#5B6475]">Remember me for 30 days</label>
        </div>

        <div className="text-right">
          <Link
            href="/forgot-password"
            className="text-sm font-medium text-[#2F5BEA] hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isPending}
          className="flex h-11 w-full items-center justify-center rounded-lg bg-[#2F5BEA] text-sm font-semibold text-white shadow-sm transition hover:bg-[#2348c5] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
    </div>
  );
}