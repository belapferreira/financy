import { formatAmountMonetary } from '@/utils/format-amount-monetary';

export interface TransactionValueProps {
  value: number;
  type: 'income' | 'expense';
}

export const TransactionValue = (props: TransactionValueProps) => {
  const { value, type } = props;
  return (
    <div className="flex items-center justify-end gap-2 w-44">
      {type === 'income' ? '+ ' : '- '}
      <span className="text-sm text-foreground font-semibold">
        {formatAmountMonetary(value)}
      </span>
    </div>
  );
};
