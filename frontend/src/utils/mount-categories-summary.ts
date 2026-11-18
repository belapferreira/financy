import { ArrowUpDownIcon, TagIcon } from 'lucide-react';

import type { Category } from '@/@types';

import { getCategoryIcon } from './get-category-icon';

export const mountCategoriesSummary = (categories: Category[]) => {
  const transactionsTotalCount = categories.reduce(
    (acc, category) => acc + category.transactionsCount,
    0
  );

  const categoriesAmount = categories.length;

  const mostUsedCategory = categories.reduce((prev, current) => {
    return prev.transactionsCount > current.transactionsCount ? prev : current;
  }, categories[0]);

  const mostUsedCategoryTitle =
    mostUsedCategory?.transactionsCount > 0
      ? 'Categoria mais utilizada'
      : 'Categoria em destaque';

  const categoriesSummary = [
    {
      slug: 'total-categories',
      title: 'Saldo de categorias',
      icon: {
        component: TagIcon,
        className: 'text-gray-700 size-8 pt-2',
      },
      value: categoriesAmount,
      visible: true,
    },
    {
      slug: 'total-transactions',
      title: 'Total de transações',
      icon: {
        component: ArrowUpDownIcon,
        className: 'text-purple-base size-8 pt-2',
      },
      value: transactionsTotalCount,
      visible: true,
    },
    {
      slug: 'most-used-category',
      title:
        categoriesAmount > 0 ? mostUsedCategoryTitle : 'Aguardando categorias',
      icon: {
        component: getCategoryIcon(mostUsedCategory?.icon || 'tag'),
        className: 'text-blue-base size-8 pt-2',
      },
      value: mostUsedCategory?.title || 'Sem categorias',
      visible: !!categoriesAmount,
    },
  ];

  return { categoriesSummary };
};
