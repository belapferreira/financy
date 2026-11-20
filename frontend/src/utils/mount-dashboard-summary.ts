import {
  CircleArrowDownIcon,
  CircleArrowUpIcon,
  WalletIcon,
} from 'lucide-react';

import type { TransactionSummary } from '@/@types';

export const mountDashboardSummary = (data: TransactionSummary) => {
  console.log('data to mount', data);

  const summary = [
    {
      slug: 'total-balance',
      title: 'Saldo total',
      icon: {
        component: WalletIcon,
        className: 'text-purple-base size-5',
      },
      value: data.totalBalance,
    },
    {
      slug: 'monthly-income',
      title: 'Receitas do mês',
      icon: {
        component: CircleArrowUpIcon,
        className: 'text-brand-base size-5',
      },
      value: data.currentMonthlyIncome,
    },
    {
      slug: 'monthly-expenses',
      title: 'Despesas do mês',
      icon: {
        component: CircleArrowDownIcon,
        className: 'text-red-base size-5',
      },
      value: data.currentMonthlyExpenses,
    },
  ];

  return { summary };
};
