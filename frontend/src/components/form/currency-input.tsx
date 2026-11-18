import type { ChangeEvent, ComponentProps } from 'react';

import { Input } from '@/components/form/input';
import { formatAmountMonetary } from '@/utils/format-amount-monetary';

type CurrencyInputProps = Omit<
  ComponentProps<typeof Input>,
  'value' | 'defaultValue' | 'onChange' | 'type' | 'inputMode'
> & {
  value: number;
  onValueChange: (value: number) => void;
};

export const CurrencyInput = ({
  value,
  onValueChange,
  ...props
}: CurrencyInputProps) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const cursor = input.selectionStart ?? input.value.length;

    // Preserve the cursor relative to the digits on its right.
    const digitsAfterCursor = input.value
      .slice(cursor)
      .replace(/\D/g, '').length;

    const digits = input.value.replace(/\D/g, '');
    const cents = Number(digits || '0');

    if (!Number.isSafeInteger(cents)) return;

    onValueChange(cents / 100);

    // Restore the cursor after React applies the formatted value.
    requestAnimationFrame(() => {
      if (document.activeElement !== input) return;

      let position = input.value.length;
      let remainingDigits = digitsAfterCursor;

      while (position > 0 && remainingDigits > 0) {
        position -= 1;

        if (/\d/.test(input.value[position])) {
          remainingDigits -= 1;
        }
      }

      const firstDigit = input.value.search(/\d/);
      const nextCursor = Math.max(position, Math.max(firstDigit, 0));

      input.setSelectionRange(nextCursor, nextCursor);
    });
  };

  return (
    <Input
      {...props}
      type="text"
      inputMode="numeric"
      value={value === 0 ? '' : formatAmountMonetary(value)}
      onChange={handleChange}
    />
  );
};
