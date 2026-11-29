import type { Metadata } from 'next';
import AuthScreen from '@/screens/AuthScreens/ui/AuthScreen';

export const metadata: Metadata = { title: 'Sign in' };

export default function LoginPage() {
  return <AuthScreen />;
}