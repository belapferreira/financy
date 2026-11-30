import { gql } from '@apollo/client';

export const LIST_CATEGORIES = gql`
  query ListCategories($filters: ListCategoriesFilterInput) {
    listCategories(filters: $filters) {
      items {
        id
        title
        description
        icon
        color
        transactionsCount
      }
      total
      totalPages
      totalTransactions
      mostUsedCategory {
        title
        icon
        transactionsCount
      }
    }
  }
`;

export const LIST_CATEGORIES_OPTIONS = gql`
  query ListCategoriesOptions {
    listCategoriesOptions {
      id
      title
    }
  }
`;
