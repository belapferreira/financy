import z from 'zod';

export const schema = z.object({
  title: z.string().min(1, { message: 'O título é obrigatório' }),
  description: z.string().optional(),
  icon: z.enum([
    'briefcase-business',
    'car-front',
    'heart-pulse',
    'piggy-bank',
    'shopping-cart',
    'ticket',
    'tool-case',
    'utensils',
    'paw-print',
    'house',
    'gift',
    'dumbbell',
    'book-open',
    'baggage-claim',
    'mailbox',
    'receipt-text',
  ]),
  color: z.enum(['green', 'blue', 'purple', 'pink', 'red', 'orange', 'yellow']),
});
