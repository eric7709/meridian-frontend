'use client';

import { useState } from 'react';
import { Send, CheckCircle2, Mail, Phone } from 'lucide-react';
import { Role } from './HelpHeader';
import { useCreateSupportTicket } from '@/features/supportTicket/hooks/useCreateSupportTicket';

const ISSUE_OPTIONS: Record<Role, string[]> = {
  STUDENT: [
    'Result / Grade Inquiry',
    'Profile Information Correction',
    'Password Reset / Login Issue',
    'Other',
  ],
  TEACHER: [
    'Result Submission Issue',
    'Subject / Class Assignment',
    'Student Score Correction',
    'Other',
  ],
  ADMIN: [
    'System Configuration',
    'Staff / Student Record Issue',
    'Result Approval Issue',
    'Other',
  ],
  IT_SUPPORT: [
    'Server / Database Issue',
    'Account Lockout / Security',
    'Bug Report',
    'Other',
  ],
};

interface HelpContactProps {
  role: Role;
}

export default function HelpContact({ role }: HelpContactProps) {
  const [issueType, setIssueType] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const createTicket = useCreateSupportTicket();

  const normalizedRole = role?.toUpperCase() as Role;
  const issueOptions = ISSUE_OPTIONS[normalizedRole] ?? [];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!issueType || !subject.trim() || !message.trim() || createTicket.isPending) return;

    try {
      await createTicket.mutateAsync({
        issueType,
        subject: subject.trim(),
        message: message.trim(),
      });
      setSubmitted(true);
      setIssueType('');
      setSubject('');
      setMessage('');
      window.setTimeout(() => setSubmitted(false), 3000);
    } catch {
      // Keep the form values so the user can retry.
    }
  };

  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <h2 className="mb-1 text-[14px] font-bold text-[#14213D]">Contact Support</h2>
      <p className="mb-4 text-[12px] text-[#5B6475]">
        Need further assistance? Send a message directly to the support team.
      </p>

      {submitted ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50/60 p-6 text-center">
          <CheckCircle2 size={28} className="mb-2 text-emerald-600" />
          <p className="text-[13px] font-bold text-[#14213D]">Message Sent</p>
          <p className="mt-1 text-[12px] text-[#5B6475]">
            Your request has been logged. Our team will respond shortly.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="mb-1.5 block text-[12px] font-semibold text-[#14213D]">
              Issue Category
            </label>
            <select
              value={issueType}
              onChange={(e) => setIssueType(e.target.value)}
              required
              className="w-full rounded-lg border border-[#E6E9F0] bg-white px-3 py-2 text-[13px] text-[#14213D] outline-none transition-colors focus:border-[#2F5BEA]"
            >
              <option value="" disabled>
                Select an issue...
              </option>
              {issueOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-[12px] font-semibold text-[#14213D]">
              Subject
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Brief summary of your issue"
              required
              className="w-full rounded-lg border border-[#E6E9F0] bg-white px-3 py-2 text-[13px] text-[#14213D] placeholder:text-[#8A94A6] outline-none transition-colors focus:border-[#2F5BEA]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[12px] font-semibold text-[#14213D]">
              Description
            </label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Provide details so we can help resolve this quickly..."
              required
              className="w-full resize-none rounded-lg border border-[#E6E9F0] bg-white px-3 py-2 text-[13px] text-[#14213D] placeholder:text-[#8A94A6] outline-none transition-colors focus:border-[#2F5BEA]"
            />
          </div>

          <button
            type="submit"
            disabled={createTicket.isPending}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2F5BEA] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#244BC5]"
          >
            <Send size={15} />
            {createTicket.isPending ? 'Submitting…' : 'Submit Ticket'}
          </button>
          {createTicket.isError && (
            <p role="alert" className="text-[12px] text-red-600">
              We couldn’t submit your request. Please try again.
            </p>
          )}
        </form>
      )}

      <div className="mt-5 border-t border-[#E6E9F0] pt-4">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#8A94A6]">
          Direct Channels
        </p>
        <div className="space-y-1.5 text-[12px] text-[#5B6475]">
          <div className="flex items-center gap-2">
            <Mail size={14} className="text-[#2F5BEA]" />
            <span>support@schoolportal.edu</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={14} className="text-[#2F5BEA]" />
            <span>+234 800 000 0000 (Mon–Fri, 8am–4pm)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
