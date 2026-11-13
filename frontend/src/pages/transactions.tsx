import { PlusIcon, SquarePenIcon, TrashIcon } from 'lucide-react';

import { Badge } from '@/components/badge';
import { Field } from '@/components/form/field';
import { Input } from '@/components/form/input';
import { NewTransactionDialog } from '@/components/new-transaction.dialog';
import { Tile } from '@/components/tile';
import { TransactionType } from '@/components/transaction-type';
import { TransactionValue } from '@/components/transaction-value';
import { Button } from '@/components/ui/button';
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
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { colors } from '@/constants';
import { transactions } from '@/data';
import { AuthLayout } from '@/layouts/auth.layout';
import { formatDate } from '@/utils/format-date';

export const TransactionsPage = () => {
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

          <NewTransactionDialog>
            <Button size="sm">
              <PlusIcon />
              Nova transação
            </Button>
          </NewTransactionDialog>
        </div>

        {/* Filters */}
        <Card className="px-6 py-5">
          <CardContent className="flex gap-4 p-0">
            <Field label="Buscar">
              <Input placeholder="Buscar por descrição" />
            </Field>

            <Field label="Tipo">
              <Input placeholder="Receita ou Despesa" />
            </Field>

            <Field label="Categoria">
              <Input placeholder="Categoria" />
            </Field>

            <Field label="Período">
              <Input placeholder="Data" />
            </Field>
          </CardContent>
        </Card>

        {/* Transactions table */}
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
                    icon={transaction.category.icon}
                    color={transaction.category.color as keyof typeof colors}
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
                    color={transaction.category.color as keyof typeof colors}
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
                    className="text-destructive"
                  >
                    <TrashIcon />
                  </Button>

                  <Button variant="outline" size="icon">
                    <SquarePenIcon />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>

          <TableFooter className="flex gap-6 w-full px-6 py-4 bg-white rounded-b-xl">
            <TableRow className="flex items-center justify-between gap-6 w-full">
              <span className="shrink-0">1 a 10 | 27 resultados</span>

              <Pagination className="justify-end">
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious size="icon" />
                  </PaginationItem>

                  <PaginationItem>
                    <PaginationLink>1</PaginationLink>
                  </PaginationItem>

                  <PaginationItem>
                    <PaginationLink>2</PaginationLink>
                  </PaginationItem>

                  <PaginationItem>
                    <PaginationLink>3</PaginationLink>
                  </PaginationItem>

                  <PaginationItem>
                    <PaginationNext size="icon" />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </TableRow>
          </TableFooter>
        </Table>
      </div>
    </AuthLayout>
  );
};
