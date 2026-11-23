import { SCHOOL_NAME } from '../utils/authContent';

interface AuthLogoProps {
  tone?: 'light' | 'dark';
}

export default function AuthLogo({ tone = 'dark' }: AuthLogoProps) {
  const isLight = tone === 'light';

  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-xl text-lg font-extrabold tracking-tight transition-colors ${
          isLight ? 'bg-white text-[#14213D] shadow-lg shadow-black/10' : 'bg-[#14213D] text-white'
        }`}
      >
        BI
      </div>
      <div className="flex flex-col">
        <span
          className={`text-[16px] font-bold leading-tight tracking-tight ${
            isLight ? 'text-white' : 'text-[#14213D]'
          }`}
        >
          Meridian Internal
        </span>
        <span
          className={`text-[11px] font-medium uppercase tracking-wider ${
            isLight ? 'text-[#8E9BB3]' : 'text-[#5B6475]'
          }`}
        >
          Teacher Portal
        </span>
      </div>
    </div>
  );
}