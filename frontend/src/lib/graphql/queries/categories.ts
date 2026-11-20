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
    }
  }
`;
