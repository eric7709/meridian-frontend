import type { Metadata } from 'next';
import ResetPasswordScreen from '@/screens/AuthScreens/ui/ResetPasswordScreen';

export const metadata: Metadata = { title: 'Reset password' };

interface ResetPasswordPageProps {
  searchParams: Promise<{ token?: string | string[] }>;
}

export default async function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  const { token } = await searchParams;

  return (
    <ResetPasswordScreen token={typeof token === 'string' ? token : ''} />
  );
}
