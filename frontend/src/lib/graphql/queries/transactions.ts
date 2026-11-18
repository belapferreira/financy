import { gql } from '@apollo/client';

export const LIST_TRANSACTIONS = gql`
  query ListTransactions($filters: ListTransactionsFilterInput) {
    listTransactions(filters: $filters) {
      items {
        id
        description
        category {
          id
          color
          icon
          title
        }
        amount
        type
        date
      }
      total
      totalPages
    }
  }
`;
