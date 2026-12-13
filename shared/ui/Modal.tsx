'use client';

import { useEffect, useId, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  title: string;
  description?: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  /** `lg` suits lists and tables; every existing modal stays `md`. */
  size?: 'md' | 'lg';
}

export default function Modal({ title, description, onClose, children, footer, size = 'md' }: ModalProps) {
  const titleId = useId();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14213D]/40 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`flex max-h-[90vh] w-full ${size === 'lg' ? 'max-w-2xl' : 'max-w-md'} flex-col rounded-xl border border-[#E6E9F0] bg-white shadow-[0_12px_40px_rgba(20,33,61,0.18)]`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E6E9F0] px-5 py-4">
          <div>
            <h2 id={titleId} className="text-[16px] font-bold text-[#14213D]">{title}</h2>
            {description && <p className="mt-0.5 text-[12px] text-[#5B6475]">{description}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-md p-1.5 text-[#5B6475] transition hover:bg-slate-100 hover:text-[#14213D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BEA]"
          >
            <X size={16} />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-4">{children}</div>

        {footer && (
          <div className="flex justify-end gap-2 rounded-b-xl border-t border-[#E6E9F0] bg-[#F8F9FA] px-5 py-3">{footer}</div>
        )}
      </div>
    </div>
  );
}
