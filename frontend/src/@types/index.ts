export interface User {
  id: string;
  name: string;
  email: string;
  createdAt?: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterResponse {
  register: {
    token: string;
    user: User;
  };
}

export interface LoginResponse {
  login: {
    token: string;
    user: User;
  };
}

export interface Category {
  id: string;
  title: string;
  description?: string;
  icon: string;
  color: string;
  transactionsCount: number;
  transactionsBalance: number;
}

export interface CategoryList {
  items: Category[];
  total: number;
  totalPages: number;
}

export interface CategoryListWithSummary extends CategoryList {
  totalTransactions: number;
  mostUsedCategory: Pick<
    Category,
    'title' | 'icon' | 'transactionsCount'
  > | null;
}

export interface CategoryOptions {
  id: string;
  title: string;
}

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  description?: string;
  date: string;
  amount: number;
  category: Category;
}

export interface TransactionList {
  items: Transaction[];
  total: number;
  totalPages: number;
}

export interface TransactionSummary {
  totalBalance: number;
  currentMonthlyIncome: number;
  currentMonthlyExpenses: number;
}

export interface DashboardSummary {
  transactionsSummary: TransactionSummary;
  recentTransactions: TransactionList;
  listCategories: CategoryList;
}
