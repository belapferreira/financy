import { Checkbox as UICheckbox } from '@/components/ui/checkbox';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';

interface CheckboxProps {
  label: string;
  error?: string;
}

export const Checkbox = (props: CheckboxProps) => {
  const { label, error } = props;

  return (
    <Field orientation="horizontal">
      <UICheckbox />
      <FieldLabel>{label}</FieldLabel>

      {error && <FieldError className="text-xs">{error}</FieldError>}
    </Field>
  );
};
