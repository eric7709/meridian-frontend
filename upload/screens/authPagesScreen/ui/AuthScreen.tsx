import AuthBrandPanel from './AuthBrandPanel';
import AuthFormPanel from './AuthFormPanel';

export default function AuthScreen() {
  return (
    <main className="flex min-h-screen bg-white font-sans text-[#14213D]">
      <AuthBrandPanel />
      <AuthFormPanel />
    </main>
  );
}
