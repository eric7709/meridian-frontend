import AuthLogo from './AuthLogo';
import { SCHOOL_NAME } from '../utils/authContent';

export default function AuthBrandPanel() {
  return (
    <section className="relative hidden flex-1 flex-col justify-between overflow-hidden bg-[#14213D] px-16 py-12 text-white lg:flex">
      
      {/* Decorative Background Glow */}
      <div className="absolute -left-24 top-1/4 h-[400px] w-[400px] rounded-full bg-[#2F5BEA]/20 blur-[120px] pointer-events-none" />
      <div className="absolute -right-24 bottom-1/4 h-[300px] w-[300px] rounded-full bg-[#2F5BEA]/10 blur-[100px] pointer-events-none" />

      {/* Top: Logo */}
      <div className="relative z-10">
        <AuthLogo tone="light" />
      </div>

      {/* Middle: Hero Copy */}
      <div className="relative z-10">
        {/* Decorative Line */}
        <div className="mb-6 h-1 w-12 rounded-full bg-[#2F5BEA]" />
        
        <h2 className="max-w-[440px] text-[42px] font-bold leading-[1.15] tracking-tight">
          One portal, <br />
          <span className="text-[#8E9BB3]">every academic journey.</span>
        </h2>
        
        <p className="mt-5 max-w-[420px] text-[15px] leading-relaxed text-[#C9D1E3]">
          A unified space for our school community. Teachers manage scores and 
          subjects, while students securely view their results and academic profiles.
        </p>

        {/* Feature Bullets */}
        <ul className="mt-8 space-y-3">
          {[
            'Real-time result checking for students', 
            'Easy score submission for teachers', 
            'Secure, unified academic records'
          ].map((item, i) => (
            <li key={i} className="flex items-center gap-3 text-sm text-[#C9D1E3]">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2F5BEA]/20 text-[#2F5BEA]">
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom: Footer */}
      <div className="relative z-10 flex items-center justify-between text-[12px] font-medium text-[#8E9BB3]">
        <p>© {new Date().getFullYear()} {SCHOOL_NAME}</p>
        <p>Staff & Student Portal</p>
      </div>
    </section>
  );
}