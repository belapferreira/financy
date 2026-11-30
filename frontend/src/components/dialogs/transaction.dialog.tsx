import { skipToken, useMutation, useQuery } from '@apollo/client/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { cn } from 'cn';
import { CircleArrowDownIcon, CircleArrowUpIcon } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { toast } from 'sonner';
import type z from 'zod';

import type { CategoryOptions, Transaction } from '@/@types';
import { Field } from '@/components/form/field';
import { Input } from '@/components/form/input';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  CREATE_TRANSACTION,
  UPDATE_TRANSACTION,
} from '@/lib/graphql/mutations/transactions';
import { LIST_CATEGORIES_OPTIONS } from '@/lib/graphql/queries/categories';
import { formatDate } from '@/utils/format-date';

import { CurrencyInput } from '../form/currency-input';
import { Calendar } from '../ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { schema } from './transaction.schema';

interface TransactionDialogProps extends Omit<
  ComponentProps<typeof Dialog>,
  'onOpenChange'
> {
  children?: ReactNode;
  onOpenChange?: (open: boolean) => void;
  onComplete?: () => void;
  transaction?: Partial<Transaction> | null;
  categoryOptions?: { value: string; label: string }[];
}

type FormData = z.infer<typeof schema>;

export const TransactionDialog = (props: TransactionDialogProps) => {
  const {
    children,
    open,
    onOpenChange,
    onComplete,
    transaction,
    categoryOptions,
  } = props;

  const form = useForm({
    mode: 'onSubmit',
    resolver: zodResolver(schema),
    values: {
      description: transaction?.description || '',
      date: transaction?.date || '',
      amount: transaction?.amount || 0,
      type: (transaction?.type || 'outcome') as FormData['type'],
      category: {
        value: transaction?.category?.id || '',
        label: transaction?.category?.title || '',
      },
    },
  });

  const { control, handleSubmit, register, formState, reset } = form;

  const { data: categoriesData } = useQuery<{
    listCategoriesOptions: CategoryOptions[];
  }>(LIST_CATEGORIES_OPTIONS, !categoryOptions?.length ? {} : skipToken);

  const [createTransaction, { loading: loadingCreate }] = useMutation(
    CREATE_TRANSACTION,
    {
      onCompleted: () => {
        toast.success('Transação criada com sucesso');
        onOpenChange?.(false);
        reset();
        onComplete?.();
      },
      onError: () => {
        toast.error('Erro ao criar transação');
      },
    }
  );

  const [updateTransaction, { loading: loadingUpdate }] = useMutation(
    UPDATE_TRANSACTION,
    {
      onCompleted: () => {
        toast.success('Transação atualizada com sucesso');
        onOpenChange?.(false);
        reset();
        onComplete?.();
      },
      onError: () => {
        toast.error('Erro ao atualizar transação');
      },
    }
  );

  const [selectedType, selectedDate] = useWatch({
    control,
    name: ['type', 'date'],
  });

  const categories = categoryOptions?.length
    ? categoryOptions
    : categoriesData?.listCategoriesOptions?.map(category => ({
        value: category.id,
        label: category.title,
      })) || [];

  const onCreateTransaction = async (data: FormData) => {
    await createTransaction({
      variables: {
        data: {
          description: data.description,
          date: data.date,
          amount: data.amount,
          type: data.type,
          categoryId: data.category.value,
        },
      },
    });
  };

  const onUpdateTransaction = async (data: FormData) => {
    if (!transaction?.id) return;

    await updateTransaction({
      variables: {
        id: transaction.id,
        data: {
          description: data.description,
          date: data.date,
          amount: data.amount,
          type: data.type,
          categoryId: data.category.value,
        },
      },
    });
  };

  const onSubmit = async (data: FormData) => {
    if (transaction) {
      await onUpdateTransaction(data);
      return;
    }

    if (!transaction) {
      await onCreateTransaction(data);
      return;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger>{children}</DialogTrigger>
      <DialogContent className="p-6 w-md gap-6 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-foreground font-semibold">
            Nova transação
          </DialogTitle>
          <DialogDescription>Registre sua despesa ou receita</DialogDescription>
        </DialogHeader>

        {/* Content */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-6 w-full"
        >
          {/* Type selection */}
          <Controller
            control={form.control}
            name="type"
            render={({ field }) => (
              <Field error={formState.errors.type?.message}>
                <div className="flex gap-2 p-2 border rounded-lg">
                  <Button
                    variant="outline"
                    onClick={() => field.onChange('expense')}
                    className={cn(
                      'flex-1 border text-muted-foreground font-normal',
                      'hover:border-red-base hover:text-red-base hover:bg-transparent',
                      'hover:[&>svg]:text-red-base',
                      selectedType === 'expense' &&
                        'border-red-base font-medium text-foreground'
                    )}
                  >
                    <CircleArrowDownIcon
                      className={cn(
                        'text-gray-400',
                        selectedType === 'expense' && 'text-red-base'
                      )}
                    />{' '}
                    Despesa
                  </Button>

                  <Button
                    variant="outline"
                    className={cn(
                      'flex-1 border text-muted-foreground font-normal',
                      'hover:border-green-base hover:text-green-base hover:bg-transparent',
                      'hover:[&>svg]:text-green-base',
                      selectedType === 'income' &&
                        'border-green-base font-medium text-foreground'
                    )}
                    onClick={() => field.onChange('income')}
                  >
                    <CircleArrowUpIcon
                      className={cn(
                        'text-gray-400',
                        selectedType === 'income' && 'text-green-base'
                      )}
                    />{' '}
                    Receita
                  </Button>
                </div>
              </Field>
            )}
          />

          {/* Form input fields */}
          <div className="flex flex-col gap-4">
            <Field
              label="Descrição"
              error={formState.errors.description?.message}
            >
              <Input
                placeholder="Ex: Almoço no restaurante"
                {...register('description')}
              />
            </Field>

            <div className="flex gap-4">
              <Controller
                control={form.control}
                name="date"
                render={({ field }) => (
                  <Field label="Data" error={formState.errors.date?.message}>
                    <Popover>
                      <PopoverTrigger
                        render={
                          <button
                            className={cn(
                              'flex items-center px-2.5 flex-1 text-gray-400 h-12 border border-input rounded-lg shrink-0 min-h-12 max-h-12',
                              selectedDate && 'text-foreground'
                            )}
                          >
                            {selectedDate
                              ? formatDate(selectedDate)
                              : 'Selecione'}
                          </button>
                        }
                      />

                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={
                            selectedDate ? new Date(selectedDate) : undefined
                          }
                          onSelect={date => {
                            field.onChange(date ? date.toISOString() : '');
                          }}
                          defaultMonth={
                            selectedDate ? new Date(selectedDate) : undefined
                          }
                        />
                      </PopoverContent>
                    </Popover>
                  </Field>
                )}
              />

              <Controller
                control={form.control}
                name="amount"
                render={({ field, fieldState }) => (
                  <Field label="Valor" error={fieldState.error?.message}>
                    <CurrencyInput
                      ref={field.ref}
                      name={field.name}
                      value={field.value}
                      onBlur={field.onBlur}
                      onValueChange={field.onChange}
                      placeholder="R$ 0,00"
                      aria-invalid={fieldState.invalid}
                    />
                  </Field>
                )}
              />
            </div>

            <Field label="Categoria" error={formState.errors.category?.message}>
              <Controller
                control={form.control}
                name="category"
                render={({ field }) => (
                  <Select
                    items={categories}
                    onValueChange={value => {
                      const selectedOption = categories?.find(
                        option => option.value === value
                      );

                      field.onChange(
                        selectedOption || { value: '', label: '' }
                      );
                    }}
                    value={field.value.value}
                  >
                    <SelectTrigger className="flex !h-12">
                      <SelectValue
                        placeholder="Selecione uma categoria"
                        className="h-12"
                      />
                    </SelectTrigger>

                    <SelectContent>
                      {categories?.map(option => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </Field>
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={loadingCreate || loadingUpdate || formState.isSubmitting}
          >
            Salvar
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
