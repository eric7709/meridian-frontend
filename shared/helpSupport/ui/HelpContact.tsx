import { Mail, Phone, MapPin, Send } from 'lucide-react';

interface HelpContactProps {
  role: 'student' | 'teacher' | 'admin';
}

export default function HelpContact({ role }: HelpContactProps) {
  // Dynamic issue options based on role
  const issueOptions = 
    role === 'teacher' ? ['Result Submission Error', 'Account Access', 'Class Allocation', 'Other'] :
    role === 'admin' ? ['System Bug', 'Database Backup', 'Staff Account Issue', 'Other'] :
    ['Profile Correction', 'Result Error', 'Login Problem', 'Other'];

  return (
    <div className="h-full rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <h2 className="mb-4 text-[14px] font-bold text-[#14213D]">Contact Support</h2>
      
      {/* Contact Info */}
      <div className="mb-6 space-y-3">
        <div className="flex items-center gap-2.5 text-[12px] text-[#5B6475]">
          <Mail size={14} className="text-[#2F5BEA]" />
          support@meridian.edu.ng
        </div>
        <div className="flex items-center gap-2.5 text-[12px] text-[#5B6475]">
          <Phone size={14} className="text-[#2F5BEA]" />
          +234 800 123 4567
        </div>
        <div className="flex items-center gap-2.5 text-[12px] text-[#5B6475]">
          <MapPin size={14} className="text-[#2F5BEA]" />
          123 Education Way, Lagos
        </div>
      </div>

      {/* Divider */}
      <div className="mb-5 h-px w-full bg-[#E6E9F0]" />

      {/* Contact Form */}
      <form className="space-y-3">
        <div>
          <label className="mb-1 block text-[11px] font-bold text-[#14213D]">Issue Type</label>
          <select className="h-9 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[12px] text-[#14213D] outline-none transition-all focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20">
            <option>Select an issue...</option>
            {issueOptions.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-[11px] font-bold text-[#14213D]">Message</label>
          <textarea 
            rows={3}
            placeholder="Describe your issue..."
            className="w-full rounded-lg border border-[#E6E9F0] bg-white px-3 py-2 text-[12px] text-[#14213D] outline-none transition-all placeholder:text-[#8A94A6] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
          ></textarea>
        </div>

        <button 
          type="submit" 
          className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#2F5BEA] py-2 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#2348c5]"
        >
          <Send size={14} />
          Send Message
        </button>
      </form>

    </div>
  );
}