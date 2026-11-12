import { CircleArrowDownIcon, CircleArrowUpIcon } from 'lucide-react';

export interface TransactionTypeProps {
  type: 'income' | 'expense';
}

export const TransactionType = (props: TransactionTypeProps) => {
  const { type } = props;

  if (type === 'income') {
    return (
      <div className="flex items-center gap-2">
        <CircleArrowUpIcon className="text-brand-base size-4" />
        <span className="text-sm text-brand-base font-semibold">Receita</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <CircleArrowDownIcon className="text-red-base size-4" />
      <span className="text-sm text-red-base font-semibold">Despesa</span>
    </div>
  );
};
