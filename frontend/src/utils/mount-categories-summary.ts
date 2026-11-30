import { ArrowUpDownIcon, TagIcon } from 'lucide-react';

import type { CategoryListWithSummary } from '@/@types';

import { getCategoryIcon } from './get-category-icon';

export const mountCategoriesSummary = (data?: CategoryListWithSummary) => {
  const categoriesAmount = data?.total ?? 0;
  const mostUsedCategory = data?.mostUsedCategory;

  const mostUsedCategoryTitle =
    mostUsedCategory && mostUsedCategory.transactionsCount > 0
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
      value: data?.totalTransactions ?? 0,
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
