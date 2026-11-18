import {
  BaggageClaimIcon,
  BookOpenIcon,
  BriefcaseBusinessIcon,
  CarFrontIcon,
  DumbbellIcon,
  GiftIcon,
  HeartPulseIcon,
  HouseIcon,
  MailboxIcon,
  PawPrintIcon,
  PiggyBankIcon,
  ReceiptTextIcon,
  ShoppingCartIcon,
  TicketIcon,
  ToolCaseIcon,
  UtensilsIcon,
} from 'lucide-react';

export const colors = {
  green: {
    container: 'bg-green-light',
    text: 'text-green-dark',
    icon: 'text-green-base',
    bg: 'bg-green-base',
  },
  blue: {
    container: 'bg-blue-light',
    text: 'text-blue-dark',
    icon: 'text-blue-base',
    bg: 'bg-blue-base',
  },
  purple: {
    container: 'bg-purple-light',
    text: 'text-purple-dark',
    icon: 'text-purple-base',
    bg: 'bg-purple-base',
  },
  pink: {
    container: 'bg-pink-light',
    text: 'text-pink-dark',
    icon: 'text-pink-base',
    bg: 'bg-pink-base',
  },
  red: {
    container: 'bg-red-light',
    text: 'text-red-dark',
    icon: 'text-red-base',
    bg: 'bg-red-base',
  },
  orange: {
    container: 'bg-orange-light',
    text: 'text-orange-dark',
    icon: 'text-orange-base',
    bg: 'bg-orange-base',
  },
  yellow: {
    container: 'bg-yellow-light',
    text: 'text-yellow-dark',
    icon: 'text-yellow-base',
    bg: 'bg-yellow-base',
  },
  gray: {
    container: 'bg-gray-200',
    text: 'text-gray-700',
    icon: 'text-gray-600',
    bg: 'bg-gray-600',
  },
};

const colorKeys = Object.keys(colors) as (keyof typeof colors)[];

export const categoriesColors = colorKeys
  .filter(color => color !== 'gray')
  .map(color => {
    return {
      color,
      ...colors[color],
    };
  });

export const icons = [
  {
    slug: 'briefcase-business',
    icon: BriefcaseBusinessIcon,
  },
  {
    slug: 'car-front',
    icon: CarFrontIcon,
  },
  {
    slug: 'heart-pulse',
    icon: HeartPulseIcon,
  },
  {
    slug: 'piggy-bank',
    icon: PiggyBankIcon,
  },
  {
    slug: 'shopping-cart',
    icon: ShoppingCartIcon,
  },
  {
    slug: 'ticket',
    icon: TicketIcon,
  },
  {
    slug: 'tool-case',
    icon: ToolCaseIcon,
  },
  {
    slug: 'utensils',
    icon: UtensilsIcon,
  },
  {
    slug: 'paw-print',
    icon: PawPrintIcon,
  },
  {
    slug: 'house',
    icon: HouseIcon,
  },
  {
    slug: 'gift',
    icon: GiftIcon,
  },
  {
    slug: 'dumbbell',
    icon: DumbbellIcon,
  },
  {
    slug: 'book-open',
    icon: BookOpenIcon,
  },
  {
    slug: 'baggage-claim',
    icon: BaggageClaimIcon,
  },
  {
    slug: 'mailbox',
    icon: MailboxIcon,
  },
  {
    slug: 'receipt-text',
    icon: ReceiptTextIcon,
  },
];

export const typeOptions = [
  {
    value: 'income',
    label: 'Entrada',
  },
  {
    value: 'expense',
    label: 'Saída',
  },
  {
    value: 'all',
    label: 'Todos',
  },
];
