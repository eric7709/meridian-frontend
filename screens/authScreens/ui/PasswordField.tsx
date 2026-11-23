'use client';

import { forwardRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import Input, { type InputProps } from '@/shared/ui/Input';

type PasswordFieldProps = Omit<InputProps, 'type' | 'rightIcon'>;

const PasswordField = forwardRef<HTMLInputElement, PasswordFieldProps>(
  function PasswordField(props, ref) {
    const [visible, setVisible] = useState(false);

    return (
      <Input
        ref={ref}
        {...props}
        type={visible ? 'text' : 'password'}
        rightIcon={
          <button
            type="button"
            onClick={() => setVisible((current) => !current)}
            aria-label={visible ? 'Hide password' : 'Show password'}
            className="flex h-10 w-10 items-center justify-center rounded-lg transition hover:text-[#14213D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BEA]"
          >
            {visible ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        }
      />
    );
  },
);

export default PasswordField;
