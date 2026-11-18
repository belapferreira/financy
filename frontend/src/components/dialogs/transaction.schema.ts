import z from 'zod';

export const schema = z.object({
  type: z.enum(['income', 'expense'], {
    message: 'O tipo da transação é obrigatório',
  }),
  description: z
    .string()
    .trim()
    .min(1, 'A descrição da transação é obrigatória'),
  date: z
    .string()
    .trim()
    .min(1, 'A data da transação é obrigatória')
    .pipe(
      z.iso.datetime({
        offset: true,
        error: 'Informe uma data válida',
      })
    ),
  amount: z.number().min(0.01, { message: 'O valor deve ser maior que zero' }),
  category: z.object({
    value: z.string().trim().min(1, 'A categoria da transação é obrigatória'),
    label: z.string().trim().min(1, 'A categoria da transação é obrigatória'),
  }),
});
