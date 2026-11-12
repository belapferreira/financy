import {
  BriefcaseIcon,
  CarFrontIcon,
  CircleArrowDownIcon,
  CircleArrowUpIcon,
  ShoppingCartIcon,
  TicketIcon,
  UtensilsIcon,
  WalletIcon,
} from 'lucide-react';

export const summary = [
  {
    slug: 'total-balance',
    title: 'Saldo total',
    icon: {
      component: WalletIcon,
      className: 'text-purple-base size-5',
    },
    value: 12847.32,
  },
  {
    slug: 'monthly-income',
    title: 'Receitas do mês',
    icon: {
      component: CircleArrowUpIcon,
      className: 'text-brand-base size-5',
    },
    value: 4250.0,
  },
  {
    slug: 'monthly-expenses',
    title: 'Despesas do mês',
    icon: {
      component: CircleArrowDownIcon,
      className: 'text-red-base size-5',
    },
    value: 2180.45,
  },
];

export const transactions = [
  {
    id: 0,
    category: {
      slug: 'payment',
      title: 'Pagamento',
      color: 'green',
      icon: BriefcaseIcon,
    },
    description: 'Pagamento de prestação de serviço',
    amount: 10000,
    date: '2026-07-04',
    type: 'income',
  },
  {
    id: 1,
    category: {
      slug: 'food',
      title: 'Alimentação',
      color: 'blue',
      icon: UtensilsIcon,
    },
    description: 'Almoço no restaurante',
    amount: 45.5,
    date: '2026-07-15',
    type: 'expense',
  },
  {
    id: 2,
    category: {
      slug: 'transport',
      title: 'Transporte',
      color: 'purple',
      icon: CarFrontIcon,
    },
    description: 'Combustível',
    amount: 150.0,
    date: '2026-07-16',
    type: 'expense',
  },
  {
    id: 3,
    category: {
      slug: 'entertainment',
      title: 'Entretenimento',
      color: 'pink',
      icon: TicketIcon,
    },
    description: 'Cinema',
    amount: 30.0,
    date: '2026-07-17',
    type: 'expense',
  },
  {
    id: 4,
    category: {
      slug: 'shopping',
      title: 'Compras',
      color: 'orange',
      icon: ShoppingCartIcon,
    },
    description: 'Nova camiseta',
    amount: 80.0,
    date: '2026-07-18',
    type: 'expense',
  },
];

const categoriesValues = {
  payment: {
    slug: 'payment',
    title: 'Pagamento',
    color: 'green',
    icon: BriefcaseIcon,
  },
  food: {
    slug: 'food',
    title: 'Alimentação',
    color: 'blue',
    icon: UtensilsIcon,
  },
  transport: {
    slug: 'transport',
    title: 'Transporte',
    color: 'purple',
    icon: CarFrontIcon,
  },
  entertainment: {
    slug: 'entertainment',
    title: 'Entretenimento',
    color: 'pink',
    icon: TicketIcon,
  },
  shopping: {
    slug: 'shopping',
    title: 'Compras',
    color: 'orange',
    icon: ShoppingCartIcon,
  },
};

export const categories = [
  {
    categoriesValues: categoriesValues.payment,
    count: 1,
    totalAmount: 10000,
  },
  {
    categoriesValues: categoriesValues.food,
    count: 1,
    totalAmount: 45.5,
  },
  {
    categoriesValues: categoriesValues.transport,
    count: 1,
    totalAmount: 150.0,
  },
  {
    categoriesValues: categoriesValues.entertainment,
    count: 1,
    totalAmount: 30.0,
  },
  {
    categoriesValues: categoriesValues.shopping,
    count: 1,
    totalAmount: 80.0,
  },
];
