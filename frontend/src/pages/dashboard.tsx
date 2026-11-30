import { useQuery } from '@apollo/client/react';
import {
  ChevronRightIcon,
  CircleArrowDownIcon,
  CircleArrowUpIcon,
  PlusIcon,
  SquareDashedPlusIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

import type { DashboardSummary } from '@/@types';
import { Badge } from '@/components/badge';
import { CategoryDialog } from '@/components/dialogs/category.dialog';
import { TransactionDialog } from '@/components/dialogs/transaction.dialog';
import { Tile } from '@/components/tile';
import { TransactionValue } from '@/components/transaction-value';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { colors } from '@/constants';
import { AuthLayout } from '@/layouts/auth.layout';
import { GET_DASHBOARD_DATA } from '@/lib/graphql/queries/dashboard';
import { cn } from '@/lib/utils';
import { formatAmountMonetary } from '@/utils/format-amount-monetary';
import { formatDate } from '@/utils/format-date';
import { generateArray } from '@/utils/generate-array';
import { getCategoryIcon } from '@/utils/get-category-icon';
import { mountDashboardSummary } from '@/utils/mount-dashboard-summary';

export const DashboardPage = () => {
  const { data, loading, refetch } = useQuery<DashboardSummary>(
    GET_DASHBOARD_DATA,
    { fetchPolicy: 'cache-and-network' }
  );

  const summaryItems = generateArray(3);

  const { summary } = data?.transactionsSummary
    ? mountDashboardSummary(data.transactionsSummary)
    : { summary: [] };

  const transactions = data?.recentTransactions.items || [];
  const categories = data?.listCategories.items || [];

  const handleComplete = async () => {
    try {
      await refetch();
    } catch {
      toast.error('Não foi possível atualizar o painel');
    }
  };

  return (
    <AuthLayout>
      <div className="max-w-7xl grid md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {/* Summary cards*/}
        {loading ? (
          <>
            {summaryItems.map(item => (
              <div
                key={item}
                className="h-32 animate-pulse bg-border rounded-xl"
              />
            ))}
          </>
        ) : (
          <>
            {summary.map(
              (
                { slug, title, icon: { component: Icon, className }, value },
                index
              ) => (
                <Card
                  key={slug}
                  className={cn(
                    'w-full p-6',
                    index === 0 && 'md:col-span-2 lg:col-span-1'
                  )}
                >
                  <CardContent className="flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <Icon className={className} />
                      <span className="text-muted-foreground text-xs uppercase">
                        {title}
                      </span>
                    </div>

                    <span className="text-foreground text-[1.75rem] font-bold">
                      {formatAmountMonetary(value)}
                    </span>
                  </CardContent>
                </Card>
              )
            )}
          </>
        )}

        {/* Transactions */}
        {loading ? (
          <div className="w-full lg:col-span-2 h-122 bg-border animate-pulse rounded-xl" />
        ) : transactions.length ? (
          <Card className="w-full lg:col-span-2 p-0 gap-0">
            <CardHeader className="flex items-center justify-between pl-6 pr-2 py-5 border-b">
              <CardTitle className="text-xs text-muted-foreground font-medium uppercase">
                Transações recentes
              </CardTitle>

              <Link to="/transactions">
                <Button variant="link">
                  Ver todas <ChevronRightIcon />
                </Button>
              </Link>
            </CardHeader>

            <CardContent className="p-0">
              {transactions.map(transaction => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between gap-6 px-6 py-4 border-b last:border-b-0"
                >
                  {/* Left */}
                  <div className="flex items-center gap-4">
                    {/* Tile */}
                    <Tile
                      icon={getCategoryIcon(transaction.category.icon)}
                      color={transaction.category.color as keyof typeof colors}
                    />

                    {/* Description */}
                    <div className="flex flex-col">
                      <span className="text-foreground font-medium line-clamp-1 flex-1 min-w-0 whitespace-normal">
                        {transaction.description}
                      </span>
                      <span className="text-muted-foreground text-sm ">
                        {formatDate(transaction.date)}
                      </span>
                    </div>
                  </div>

                  {/* Right */}
                  <div className="flex items-center gap-6">
                    <span className="flex items-center justify-center w-36 shrink-0">
                      <Badge
                        title={transaction.category.title}
                        color={
                          transaction.category.color as keyof typeof colors
                        }
                      />
                    </span>

                    <div className="flex items-center justify-end gap-2 w-44 shrink-0">
                      <TransactionValue
                        value={transaction.amount}
                        type={transaction.type}
                      />

                      {transaction.type === 'income' ? (
                        <CircleArrowUpIcon className="text-brand-base size-4" />
                      ) : (
                        <CircleArrowDownIcon className="text-red-base size-4" />
                      )}
                    </div>
                  </div>
                </div>
              ))}

              <div className="flex items-center justify-center px-6 py-5">
                <TransactionDialog onComplete={handleComplete}>
                  <Button variant="link">
                    <PlusIcon /> Nova transação
                  </Button>
                </TransactionDialog>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="flex flex-col items-center border border-gray-300 border-dashed rounded-md justify-center gap-4 w-full py-20 lg:col-span-2">
            <SquareDashedPlusIcon className="size-8 text-muted-foreground" />

            <p className="text-muted-foreground text-sm">
              Nenhuma transação encontrada
            </p>

            <TransactionDialog onComplete={handleComplete}>
              <Button variant="link" className="text-sm">
                <PlusIcon /> Nova transação
              </Button>
            </TransactionDialog>
          </div>
        )}

        {/* Categories */}
        {loading ? (
          <div className="w-full h-70 bg-border animate-pulse rounded-xl" />
        ) : categories.length ? (
          <Card className="w-full p-0 gap-0 h-fit">
            <CardHeader className="flex items-center justify-between pl-6 pr-2 py-5 border-b">
              <CardTitle className="text-xs text-muted-foreground font-medium uppercase">
                Categorias
              </CardTitle>

              <Link to="/categories">
                <Button variant="link">
                  Gerenciar <ChevronRightIcon />
                </Button>
              </Link>
            </CardHeader>

            <CardContent className="flex flex-col gap-5 p-6">
              {categories.map(category => (
                <div
                  className="flex items-center justify-between"
                  key={category.id}
                >
                  <Badge
                    title={category.title}
                    color={category.color as keyof typeof colors}
                  />

                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground">
                      {category.transactionsCount}{' '}
                      {category.transactionsCount === 1 ? 'item' : 'itens'}
                    </span>

                    <span className="text-sm text-foreground font-bold w-32 text-right">
                      {formatAmountMonetary(category.transactionsBalance)}
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ) : (
          <div className="flex flex-col items-center border border-gray-300 border-dashed rounded-md justify-center gap-4 w-full py-20">
            <SquareDashedPlusIcon className="size-8 text-muted-foreground" />

            <p className="text-muted-foreground text-sm">
              Nenhuma categoria encontrada
            </p>

            <CategoryDialog onComplete={handleComplete}>
              <Button variant="link" className="text-sm">
                <PlusIcon /> Nova categoria
              </Button>
            </CategoryDialog>
          </div>
        )}
      </div>
    </AuthLayout>
  );
};
