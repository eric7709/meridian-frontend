import type { Metadata } from 'next';
import AuthScreen from '@/screens/authScreens/ui/AuthScreen';

export const metadata: Metadata = { title: 'Sign in' };

export default function LoginPage() {
  return <AuthScreen />;
}
