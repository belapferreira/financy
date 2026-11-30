import { useMutation, useQuery } from '@apollo/client/react';
import { endOfDay, startOfDay } from 'date-fns';
import {
  PlusIcon,
  SearchIcon,
  SquareDashedPlusIcon,
  SquarePenIcon,
  TrashIcon,
} from 'lucide-react';
import { useState } from 'react';
import type { DateRange } from 'react-day-picker';
import { toast } from 'sonner';
import { useDebouncedCallback } from 'use-debounce';

import type { CategoryOptions, Transaction, TransactionList } from '@/@types';
import { Badge } from '@/components/badge';
import { TransactionDialog } from '@/components/dialogs/transaction.dialog';
import { Field } from '@/components/form/field';
import { Input } from '@/components/form/input';
import { Tile } from '@/components/tile';
import { TransactionType } from '@/components/transaction-type';
import { TransactionValue } from '@/components/transaction-value';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent } from '@/components/ui/card';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { type colors, typeOptions } from '@/constants';
import { AuthLayout } from '@/layouts/auth.layout';
import { DELETE_TRANSACTION } from '@/lib/graphql/mutations/transactions';
import { LIST_CATEGORIES_OPTIONS } from '@/lib/graphql/queries/categories';
import { LIST_TRANSACTIONS } from '@/lib/graphql/queries/transactions';
import { cn } from '@/utils/cn';
import { formatDate } from '@/utils/format-date';
import { getCategoryIcon } from '@/utils/get-category-icon';

const PAGE_SIZE = 10;

export const TransactionsPage = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);

  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedDateRange, setSelectedDateRange] = useState<DateRange>();

  const { data: categories } = useQuery<{
    listCategoriesOptions: CategoryOptions[];
  }>(LIST_CATEGORIES_OPTIONS);

  const { data, loading, refetch } = useQuery<{
    listTransactions: TransactionList;
  }>(LIST_TRANSACTIONS, {
    variables: {
      filters: {
        search: debouncedSearchTerm || undefined,
        type: selectedType !== 'all' ? selectedType : undefined,
        categoryId: selectedCategory !== 'all' ? selectedCategory : undefined,
        dateFrom: selectedDateRange?.from
          ? startOfDay(selectedDateRange.from).toISOString()
          : undefined,
        dateTo: selectedDateRange?.to
          ? endOfDay(selectedDateRange.to).toISOString()
          : undefined,
        page,
        pageSize: PAGE_SIZE,
      },
    },
  });

  const handleComplete = async () => {
    try {
      const { data: refreshed } = await refetch();
      if (!refreshed) return;

      const lastPage = Math.max(1, refreshed.listTransactions.totalPages);

      setPage(currentPage =>
        currentPage === page ? Math.min(currentPage, lastPage) : currentPage
      );
    } catch {
      toast.error('Não foi possível atualizar a lista de transações');
    }
  };

  const [deleteTransaction, { loading: loadingDelete }] = useMutation(
    DELETE_TRANSACTION,
    {
      onCompleted: () => {
        setSelectedTransaction(null);
        toast.success('Transação deletada com sucesso');
        void handleComplete();
      },
      onError: () => {
        toast.error('Erro ao deletar transação');
      },
    }
  );

  const categoryOptions =
    categories?.listCategoriesOptions?.map(category => ({
      value: category.id,
      label: category.title,
    })) || [];

  const categoryFilterOptions = [
    { value: 'all', label: 'Todas' },
    ...categoryOptions,
  ];

  const transactions =
    data?.listTransactions.items.map(transaction => ({
      ...transaction,
      category: {
        ...transaction.category,
        color: transaction.category.color as keyof typeof colors,
      },
    })) || [];

  const total = data?.listTransactions.total ?? 0;

  const totalPages = data?.listTransactions.totalPages ?? 0;

  const visibleCount = Math.min(3, totalPages);

  const firstVisiblePage = Math.max(
    1,
    Math.min(page - 1, totalPages - visibleCount + 1)
  );

  const visiblePages = Array.from(
    { length: visibleCount },
    (_, index) => firstVisiblePage + index
  );

  const firstResult = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const lastResult = Math.min(page * PAGE_SIZE, total);

  const previousDisabled = loading || page <= 1;
  const nextDisabled = loading || page >= totalPages;

  const handlePageChange = (nextPage: number) => {
    if (loading || nextPage < 1 || nextPage > totalPages || nextPage === page) {
      return;
    }

    setPage(nextPage);
  };

  const handleSearchTransaction = useDebouncedCallback((value: string) => {
    setDebouncedSearchTerm(value.trim());
    setPage(1);
  }, 400);

  const handleEditTransaction = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setOpenDialog(true);
  };

  const handleOpenChange = (open: boolean) => {
    setOpenDialog(open);

    if (!open) {
      setSelectedTransaction(null);
    }
  };

  const handleDeleteTransaction = (id: string) => {
    deleteTransaction({ variables: { id } });
  };

  return (
    <AuthLayout>
      <div className="max-w-7xl flex flex-col gap-8 w-full">
        {/* Head */}
        <div className="flex items-center justify-between flex-wrap gap-4 w-full md:gap-5">
          <div className="flex flex-col">
            <h1 className="text-foreground text-2xl font-bold">Transações</h1>
            <p className="text-muted-foreground">
              Gerencie todas as suas transações financeiras
            </p>
          </div>

          <TransactionDialog
            open={openDialog}
            onOpenChange={handleOpenChange}
            onComplete={handleComplete}
            transaction={selectedTransaction}
            categoryOptions={categoryOptions}
          >
            <Button size="sm" disabled={loading || loadingDelete}>
              <PlusIcon />
              Nova transação
            </Button>
          </TransactionDialog>
        </div>

        {/* Filters */}
        <Card className="px-6 py-5">
          <CardContent className="flex gap-4 p-0">
            <Field label="Buscar">
              <Input
                placeholder="Buscar por descrição"
                icon={<SearchIcon />}
                onChange={e => {
                  setSearchTerm(e.target.value);
                  handleSearchTransaction(e.target.value);
                }}
                value={searchTerm}
              />
            </Field>

            <Field label="Tipo">
              <Select
                items={typeOptions}
                onValueChange={value => {
                  setPage(1);
                  setSelectedType(value as string | null);
                }}
                value={selectedType || 'all'}
              >
                <SelectTrigger className="flex !h-12">
                  <SelectValue
                    placeholder="Selecione um tipo"
                    className="h-12"
                  />
                </SelectTrigger>

                <SelectContent>
                  {typeOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <Field label="Categoria">
              <Select
                items={categoryFilterOptions}
                onValueChange={value => {
                  setPage(1);
                  setSelectedCategory(value as string | null);
                }}
                value={selectedCategory || 'all'}
              >
                <SelectTrigger className="flex !h-12">
                  <SelectValue
                    placeholder="Selecione uma categoria"
                    className="h-12"
                  />
                </SelectTrigger>

                <SelectContent>
                  {categoryFilterOptions?.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <Field label="Período">
              <Popover>
                <PopoverTrigger
                  render={
                    <button
                      type="button"
                      className={cn(
                        'flex items-center px-2.5 flex-1 text-gray-400 h-12 border border-input rounded-lg shrink-0 min-h-12 max-h-12',
                        selectedDateRange?.from && 'text-foreground'
                      )}
                    >
                      {selectedDateRange?.from
                        ? `${formatDate(selectedDateRange.from.toISOString())}${
                            selectedDateRange.to
                              ? ` - ${formatDate(selectedDateRange.to.toISOString())}`
                              : ''
                          }`
                        : 'Selecione um período'}
                    </button>
                  }
                />

                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="range"
                    selected={selectedDateRange}
                    onSelect={value => {
                      setPage(1);
                      setSelectedDateRange(value);
                    }}
                    numberOfMonths={2}
                    defaultMonth={selectedDateRange?.from}
                  />
                </PopoverContent>
              </Popover>
            </Field>
          </CardContent>
        </Card>

        {/* Transactions table */}
        {loading ? (
          <div className="w-full h-122 bg-border animate-pulse rounded-xl" />
        ) : (
          <>
            {!transactions.length ? (
              <div className="flex flex-col items-center border border-gray-300 border-dashed rounded-md justify-center gap-4 w-full py-20">
                <SquareDashedPlusIcon className="size-8 text-muted-foreground" />

                <p className="text-muted-foreground text-sm">
                  Nenhuma transação encontrada
                </p>
              </div>
            ) : (
              <Table className="flex flex-col w-full bg-white rounded-xl border">
                <TableHeader className="flex gap-6 w-full">
                  <TableRow className="flex gap-6 w-full px-6 py-5 uppercase">
                    <TableHead className="flex-1 min-w-0 h-fit text-muted-foreground p-0 mx-auto">
                      Descrição
                    </TableHead>
                    <TableHead className="w-32 h-fit text-muted-foreground shrink-0 p-0 mx-auto text-center">
                      Data
                    </TableHead>
                    <TableHead className="w-44 h-fit text-muted-foreground shrink-0 p-0 mx-auto text-center">
                      Categoria
                    </TableHead>
                    <TableHead className="w-24 h-fit text-muted-foreground shrink-0 p-0 mx-auto text-center">
                      Tipo
                    </TableHead>
                    <TableHead className="w-64 h-fit text-muted-foreground shrink-0 p-0 mx-auto text-center">
                      Valor
                    </TableHead>
                    <TableHead className="h-fit text-muted-foreground w-24 shrink-0 p-0 mx-auto text-center">
                      Ações
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody className="flex flex-col w-full">
                  {transactions.map(transaction => (
                    <TableRow
                      key={transaction.id}
                      className="flex gap-6 w-full px-6 py-4"
                    >
                      <TableCell className="flex-1 min-w-0 gap-4 w-full h-fit p-0 my-auto flex items-center">
                        <Tile
                          icon={getCategoryIcon(transaction.category.icon)}
                          color={
                            transaction.category.color as keyof typeof colors
                          }
                        />

                        <span className="text-foreground font-medium line-clamp-1 flex-1 min-w-0 whitespace-normal">
                          {transaction.description}
                        </span>
                      </TableCell>
                      <TableCell className="w-32 h-fit p-0 my-auto shrink-0 flex justify-center">
                        {formatDate(transaction.date)}
                      </TableCell>
                      <TableCell className="w-44 h-fit p-0 my-auto shrink-0 flex justify-center">
                        <Badge
                          color={
                            transaction.category.color as keyof typeof colors
                          }
                          title={transaction.category.title}
                        />
                      </TableCell>
                      <TableCell className="w-24 h-fit p-0 my-auto shrink-0 flex justify-center">
                        <TransactionType type={transaction.type} />
                      </TableCell>
                      <TableCell className="h-fit p-0 my-auto w-64 shrink-0 flex justify-end">
                        <TransactionValue
                          value={transaction.amount}
                          type={transaction.type}
                        />
                      </TableCell>
                      <TableCell className="flex items-center gap-2 h-fit my-auto p-0 w-24 shrink-0 flex justify-center">
                        <Button
                          size="icon"
                          variant="outline"
                          disabled={loadingDelete}
                          onClick={() =>
                            handleDeleteTransaction(transaction.id)
                          }
                          className="text-destructive"
                        >
                          <TrashIcon />
                        </Button>

                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => handleEditTransaction(transaction)}
                        >
                          <SquarePenIcon />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>

                <TableFooter className="flex gap-6 w-full px-6 py-4 bg-white rounded-b-xl">
                  <TableRow className="w-full">
                    <TableCell colSpan={6} className="block w-full p-0">
                      <div className="flex items-center justify-between gap-6">
                        <span className="shrink-0">
                          {firstResult} a {lastResult} | {total} resultados
                        </span>

                        <Pagination className="justify-end">
                          <PaginationContent>
                            <PaginationItem>
                              <PaginationPrevious
                                href="#"
                                size="icon"
                                aria-disabled={previousDisabled}
                                tabIndex={previousDisabled ? -1 : undefined}
                                className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
                                onClick={event => {
                                  event.preventDefault();
                                  handlePageChange(page - 1);
                                }}
                              />
                            </PaginationItem>

                            {visiblePages.map(pageNumber => (
                              <PaginationItem key={pageNumber}>
                                <PaginationLink
                                  href="#"
                                  aria-label={`Ir para a página ${pageNumber}`}
                                  isActive={pageNumber === page}
                                  aria-disabled={loading}
                                  tabIndex={loading ? -1 : undefined}
                                  className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
                                  onClick={event => {
                                    event.preventDefault();
                                    handlePageChange(pageNumber);
                                  }}
                                >
                                  {pageNumber}
                                </PaginationLink>
                              </PaginationItem>
                            ))}

                            <PaginationItem>
                              <PaginationNext
                                href="#"
                                size="icon"
                                aria-disabled={nextDisabled}
                                tabIndex={nextDisabled ? -1 : undefined}
                                className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
                                onClick={event => {
                                  event.preventDefault();
                                  handlePageChange(page + 1);
                                }}
                              />
                            </PaginationItem>
                          </PaginationContent>
                        </Pagination>
                      </div>
                    </TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            )}
          </>
        )}
      </div>
    </AuthLayout>
  );
};
