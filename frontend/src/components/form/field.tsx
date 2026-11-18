import type { ReactNode } from 'react';

import {
  Field as UIField,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@/components/ui/field';

interface FieldProps {
  label?: string;
  description?: string;
  error?: string;
  children: ReactNode;
  required?: boolean;
}

export const Field = (props: FieldProps) => {
  const { label, description, error, required, children } = props;

  return (
    <UIField>
      <span className="flex gap-0.5">
        {label && <FieldLabel>{label}</FieldLabel>}
        {required && <span className="text-destructive">*</span>}
      </span>
      {children}
      {description && (
        <FieldDescription className="text-xs">{description}</FieldDescription>
      )}
      {error && <FieldError className="text-xs">{error}</FieldError>}
    </UIField>
  );
};
