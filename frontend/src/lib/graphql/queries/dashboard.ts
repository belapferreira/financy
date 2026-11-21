import { gql } from '@apollo/client';

export const GET_DASHBOARD_DATA = gql`
  query GetDashboardData {
    transactionsSummary: getTransactionSummary {
      totalBalance
      currentMonthlyIncome
      currentMonthlyExpenses
    }

    recentTransactions: listTransactions(filters: { page: 1, pageSize: 5 }) {
      items {
        id
        description
        date
        amount
        type
        category {
          id
          title
          color
          icon
        }
      }
    }

    listCategories(filters: { page: 1, pageSize: 10 }) {
      items {
        id
        title
        description
        icon
        color
        transactionsCount
        transactionsBalance
      }
    }
  }
`;
