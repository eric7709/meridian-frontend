// features/auth/utils/useLoginForm.ts
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { loginSchema, type LoginFormValues, type LoginRequest } from '../types';
import { useAuthStore } from '@/features/auth/hooks/useAuthStore';
import { useAuthLogin } from '.';
import { HOME_ROUTE } from '@/screens/AuthScreens/utils/authContent';

export const useLoginForm = () => {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const { mutateAsync: login, isPending, error } = useAuthLogin();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: '',
      password: '',
      rememberMe: false,
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    try {
      const payload: LoginRequest = {
        identifier: values.identifier,
        password: values.password,
      };

      // ✅ `login` now returns an AuthUser (thanks to toAuthUser in the mutation)
      const authUser = await login(payload);

      setUser(authUser);
      router.push((authUser as { superAdmin?: boolean }).superAdmin ? '/superadmin' : HOME_ROUTE[authUser.role] ?? '/login');
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  return {
    form,
    onSubmit: form.handleSubmit(onSubmit),
    isPending,
    error,
  };
};