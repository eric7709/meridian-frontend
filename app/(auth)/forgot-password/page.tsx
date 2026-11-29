import type { Metadata } from 'next';
import ForgotPasswordScreen from '@/screens/AuthScreens/ui/ForgotPasswordScreen';

export const metadata: Metadata = { title: 'Forgot password' };

export default function ForgotPasswordPage() {
  return <ForgotPasswordScreen />;
}
