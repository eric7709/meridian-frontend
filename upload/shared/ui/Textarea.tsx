'use client';

import { forwardRef, useId, type TextareaHTMLAttributes } from 'react';
import FieldWrapper from './FieldWrapper';
import { describedBy, fieldClass } from './fieldStyles';

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    { id, label, error, hint, rows = 4, className = '', ...rest },
    ref,
  ) {
    const autoId = useId();
    const textareaId = id ?? autoId;

    return (
      <FieldWrapper id={textareaId} label={label} error={error} hint={hint}>
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy(textareaId, error, hint)}
          className={`min-h-28 resize-y px-3.5 py-3 ${fieldClass(
            Boolean(error),
          )} ${className}`}
          {...rest}
        />
      </FieldWrapper>
    );
  },
);

export default Textarea;
