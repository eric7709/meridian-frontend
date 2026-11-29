'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Role } from './HelpHeader'; // Or import from your shared types file

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_DATA: Record<Role, FAQItem[]> = {
  STUDENT: [
    {
      question: 'How do I check my results?',
      answer: 'Navigate to the "Results" tab on your sidebar. Your most recent term results will be displayed. You can use the tabs at the top to switch between First, Second, and Third term results.',
    },
    {
      question: 'My result shows a grade I do not understand. What does it mean?',
      answer: 'Grades are assigned based on the total score (CA + Exam). A1 is Excellent (70-100), B2 is Very Good (60-69), C3 is Good (50-59), D4 is Fair (45-49), E5 is Poor (40-44), and F9 is Fail (0-39).',
    },
    {
      question: 'I noticed an error in my profile details. What should I do?',
      answer: 'Student profiles are managed by the school administration. If you spot an error in your name, date of birth, or guardian information, please use the "Contact Support" form on this page to notify us.',
    },
    {
      question: 'Can I download my results as a PDF?',
      answer: 'Yes. On the Results page, click the "Download PDF" button in the top right corner. This will generate a printable report card for the currently selected term.',
    },
    {
      question: 'I forgot my password. How do I reset it?',
      answer: 'Please contact the school IT department or your form teacher. For security reasons, passwords can only be reset by the administration.',
    },
  ],
  TEACHER: [
    {
      question: 'How do I submit results for my students?',
      answer: 'Go to "My subjects" on the sidebar. Select the subject and class you want to grade, then click the "Submit results" button on the card. You will be able to enter CA and Exam scores for each student.',
    },
    {
      question: 'Why are my submitted results showing as "Pending"?',
      answer: 'All results submitted by teachers must be reviewed and approved by the School Administration before they are visible to students. This usually takes 1-2 working days.',
    },
    {
      question: 'I entered a wrong score for a student. Can I change it?',
      answer: 'If the result has not been approved yet, you can go back to the "Submit results" page and update it. If it has already been approved, you must contact the Admin to request a change.',
    },
    {
      question: 'How do I view all students in my class?',
      answer: 'Navigate to "My students" on the sidebar. You will see a list of all students across all the subjects you teach. You can search or filter by class.',
    },
    {
      question: 'Can I export my class results?',
      answer: 'Yes. When viewing the results for a specific subject, click the "Download PDF" button in the top right corner to get a printable summary of the class results.',
    },
  ],
  ADMIN: [
    {
      question: 'How do I approve pending results?',
      answer: 'Go to "Pending Approvals" on the sidebar. You will see a list of all results submitted by teachers. Click "View" to review the scores, then click "Approve & Publish" to make them visible to students.',
    },
    {
      question: 'How do I add a new student or staff member?',
      answer: 'Navigate to the "Student Directory" or "Staff Directory" and click the blue "Add Student" or "Add Staff" button in the top right corner. Fill in their details and save.',
    },
    {
      question: 'How do I change the current academic session?',
      answer: 'Go to "System Settings" and click on the "Academic Sessions" tab. You can update the active session and term, and toggle whether teachers are allowed to submit results.',
    },
    {
      question: 'Can I export the entire school directory?',
      answer: 'Yes. On the Student Directory or Staff Directory pages, click the "Export CSV" button in the top right corner. This will download a complete spreadsheet of all records.',
    },
    {
      question: 'A teacher has reported an error in a submitted result. What can I do?',
      answer: 'Go to the "All Results" page, find the specific result, and click "View". If the submission is still pending, you can reject it (sending it back to the teacher) or manually edit the score if you have the correct data.',
    },
  ],
  IT_SUPPORT: [
    {
      question: 'How do I reset a user password?',
      answer: 'Navigate to "User Management", search for the student or staff account, click the action menu, and select "Reset Password" to generate a temporary login credential.',
    },
    {
      question: 'A user is locked out of their account. How do I unlock it?',
      answer: 'Go to "Security Logs" or "User Management", locate the flagged user, and click "Unlock Account" to clear failed login attempt restrictions.',
    },
    {
      question: 'Where can I view system error logs and audit trails?',
      answer: 'Open "System Settings" and select the "Audit & Error Logs" tab to inspect recent API errors, failed submissions, and administrative changes.',
    },
  ],
};

interface HelpFAQProps {
  role: Role;
}

export default function HelpFAQ({ role }: HelpFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = FAQ_DATA[role] || [];

  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <h2 className="mb-4 text-[14px] font-bold text-[#14213D]">Frequently Asked Questions</h2>
      
      <div className="space-y-2">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div 
              key={index} 
              className={`overflow-hidden rounded-lg border transition-colors ${
                isOpen ? 'border-[#2F5BEA]/30 bg-[#F8F9FA]' : 'border-[#E6E9F0] bg-white hover:bg-slate-50'
              }`}
            >
              <button 
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between p-4 text-left"
              >
                <span className={`text-[13px] font-semibold ${isOpen ? 'text-[#2F5BEA]' : 'text-[#14213D]'}`}>
                  {faq.question}
                </span>
                {isOpen ? (
                  <ChevronUp size={16} className="shrink-0 text-[#2F5BEA]" />
                ) : (
                  <ChevronDown size={16} className="shrink-0 text-[#8A94A6]" />
                )}
              </button>
              
              {isOpen && (
                <div className="px-4 pb-4 text-[12px] leading-relaxed text-[#5B6475]">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}