export default function FeesHeader({ studentName, studentNo, className }: { studentName?: string; studentNo?: string; className?: string }) {
  const details = [studentName, studentNo, className].filter(Boolean).join(' · ');
  return (
    <header>
      <h1 className="text-[28px] font-extrabold tracking-tight text-[#0F1B33]">School Fees</h1>
      <p className="mt-1 text-[13px] text-[#667085]">{details || 'See what you owe, pay online and review every payment.'}</p>
    </header>
  );
}
