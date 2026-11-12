import { format } from 'date-fns';

export const formatDate = (date: string, pattern?: string) => {
  return format(new Date(date), pattern || 'dd/MM/yyyy');
};
