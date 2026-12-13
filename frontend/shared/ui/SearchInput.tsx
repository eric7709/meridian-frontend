'use client';

import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';

interface SearchInputProps {
  value: string; // the committed value, e.g. from the URL
  onChange: (value: string) => void; // called after the user stops typing
  placeholder: string;
  label: string;
  className?: string; // width, e.g. "sm:w-56"
  delay?: number;
}

export default function SearchInput({ value, onChange, placeholder, label, className = 'sm:w-56', delay = 300 }: SearchInputProps) {
  const [text, setText] = useState(value);

  // Follow outside changes, such as "Clear".
  useEffect(() => {
    setText(value);
  }, [value]);

  // Commit after a pause so typing stays smooth.
  useEffect(() => {
    if (text === value) return;
    const t = setTimeout(() => onChange(text), delay);
    return () => clearTimeout(t);
  }, [text, value, onChange, delay]);

  return (
    <div className={`relative w-full ${className}`}>
      <Search size={14} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
      <input
        type="search"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder}
        aria-label={label}
        className="h-9 w-full rounded-lg border border-[#E6E9F0] bg-white pl-9 pr-3 text-[12px] text-[#14213D] outline-none focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
      />
    </div>
  );
}
