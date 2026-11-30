import { useMutation, useQuery } from '@apollo/client/react';
import { cn } from 'cn';
import {
  PlusIcon,
  SquareDashedPlusIcon,
  SquarePenIcon,
  TrashIcon,
} from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

import type { Category, CategoryListWithSummary } from '@/@types';
import { Badge } from '@/components/badge';
import { CategoryDialog } from '@/components/dialogs/category.dialog';
import { DeleteCategoryDialog } from '@/components/dialogs/delete-category.dialog';
import { Tile } from '@/components/tile';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { colors } from '@/constants';
import { AuthLayout } from '@/layouts/auth.layout';
import { DELETE_CATEGORY } from '@/lib/graphql/mutations/categories';
import { LIST_CATEGORIES } from '@/lib/graphql/queries/categories';
import { generateArray } from '@/utils/generate-array';
import { getCategoryIcon } from '@/utils/get-category-icon';
import { mountCategoriesSummary } from '@/utils/mount-categories-summary';

const PAGE_SIZE = 12;

export const CategoriesPage = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<Partial<Category> | null>(null);
  const [categoryToDelete, setCategoryToDelete] = useState<Pick<
    Category,
    'id' | 'title'
  > | null>(null);

  const categorySummaryItems = generateArray(3);
  const categoryItems = generateArray(8);

  const { data, loading, refetch, fetchMore } = useQuery<{
    listCategories: CategoryListWithSummary;
  }>(LIST_CATEGORIES, {
    variables: { filters: { page: 1, pageSize: PAGE_SIZE } },
    fetchPolicy: 'network-only',
  });

  const handleComplete = async () => {
    try {
      await refetch();
    } catch {
      toast.error('Não foi possível atualizar a lista de categorias');
    }
  };

  const [deleteCategory, { loading: loadingDelete }] = useMutation(
    DELETE_CATEGORY,
    {
      update(cache) {
        // Deleting a category also removes its transactions and their totals.
        for (const fieldName of [
          'listCategories',
          'listCategoriesOptions',
          'listTransactions',
          'getTransactionSummary',
        ]) {
          cache.evict({ id: 'ROOT_QUERY', fieldName });
        }
      },
      onCompleted: () => {
        setCategoryToDelete(null);
        toast.success('Categoria deletada com sucesso');
        void handleComplete();
      },
      onError: () => {
        toast.error('Erro ao deletar categoria');
      },
    }
  );

  const categories = data?.listCategories?.items || [];
  const totalCategories = data?.listCategories?.total || 0;
  const hasMore = !!categories && categories.length < totalCategories;

  const { categoriesSummary } = mountCategoriesSummary(data?.listCategories);

  const handleLoadMore = () => {
    if (hasMore) {
      fetchMore({
        variables: {
          filters: {
            page: Math.ceil(categories.length / PAGE_SIZE) + 1,
            pageSize: PAGE_SIZE,
          },
        },
        updateQuery: (prev, { fetchMoreResult }) => {
          return {
            listCategories: {
              ...fetchMoreResult.listCategories,
              items: [
                ...(prev.listCategories?.items || []),
                ...(fetchMoreResult.listCategories?.items || []),
              ],
            },
          };
        },
      });
    }
  };

  const handleEditCategory = (category: Partial<Category>) => {
    setSelectedCategory(category as Category);
    setOpenDialog(true);
  };

  const handleOpenChange = (open: boolean) => {
    setOpenDialog(open);

    if (!open) {
      setSelectedCategory(null);
    }
  };

  const handleDeleteCategory = () => {
    if (categoryToDelete && !loadingDelete) {
      void deleteCategory({ variables: { id: categoryToDelete.id } });
    }
  };

  return (
    <AuthLayout>
      <div className="max-w-7xl flex flex-col gap-8 w-full">
        {/* Head */}
        <div className="flex items-center justify-between flex-wrap gap-4 w-full md:gap-5">
          <div className="flex flex-col">
            <h1 className="text-foreground text-2xl font-bold">Categorias</h1>
            <p className="text-muted-foreground">
              Organize suas transações por categorias
            </p>
          </div>

          <CategoryDialog
            open={openDialog}
            onOpenChange={handleOpenChange}
            onComplete={handleComplete}
            category={selectedCategory}
          >
            <Button size="sm" disabled={loading || loadingDelete}>
              <PlusIcon />
              Nova categoria
            </Button>
          </CategoryDialog>
        </div>

        {/* Summary cards*/}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {loading && !data ? (
            <>
              {categorySummaryItems.map(item => (
                <div
                  key={item}
                  className="h-32 animate-pulse bg-border rounded-xl"
                />
              ))}
            </>
          ) : (
            <>
              {categoriesSummary.map(
                (
                  {
                    slug,
                    title,
                    icon: { component: Icon, className },
                    value,
                    visible,
                  },
                  index
                ) => (
                  <Card
                    key={slug}
                    className={cn(
                      'w-full p-6',
                      !visible && 'hidden',
                      index === 0 && 'md:col-span-2 lg:col-span-1'
                    )}
                  >
                    <CardContent className="flex gap-4 p-0">
                      <Icon className={className} />

                      <div className="flex flex-col gap-2">
                        <span className="text-foreground text-[1.75rem] font-bold">
                          {value}
                        </span>
                        <span className="text-muted-foreground text-xs uppercase font-medium">
                          {title}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                )
              )}
            </>
          )}
        </div>

        {/* Categories list */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {categoryItems.map(item => (
              <div
                key={item}
                className="h-54 animate-pulse bg-border rounded-xl"
              />
            ))}
          </div>
        ) : (
          <>
            {categories.length ? (
              <div className="flex flex-col gap-6 w-full">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
                  {categories.map(
                    ({
                      id,
                      color,
                      icon,
                      title,
                      description,
                      transactionsCount,
                    }) => (
                      <Card key={id} className="p-0">
                        <CardContent className="flex flex-col gap-5 p-6">
                          <div className="flex items-center justify-between">
                            <Tile
                              icon={getCategoryIcon(icon)}
                              color={color as keyof typeof colors}
                            />

                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="icon"
                                disabled={loadingDelete}
                                aria-label={`Excluir categoria ${title}`}
                                onClick={() =>
                                  setCategoryToDelete({ id, title })
                                }
                                className="text-destructive"
                              >
                                <TrashIcon />
                              </Button>

                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() =>
                                  handleEditCategory({
                                    id,
                                    color,
                                    icon,
                                    title,
                                    description,
                                    transactionsCount,
                                  })
                                }
                              >
                                <SquarePenIcon />
                              </Button>
                            </div>
                          </div>

                          <div className="flex flex-col pb-5">
                            <span className="text-foreground font-semibold">
                              {title}
                            </span>
                            <span className="text-muted-foreground text-sm whitespace-normal line-clamp-1">
                              {description}
                            </span>
                          </div>

                          <div className="flex items-center justify-between gap-2 w-full">
                            <Badge
                              title={title}
                              color={color as keyof typeof colors}
                            />

                            <span className="text-muted-foreground text-sm">
                              {transactionsCount}{' '}
                              {transactionsCount > 1 ? 'itens' : 'item'}
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  )}
                </div>

                {hasMore && (
                  <Button variant="link" onClick={handleLoadMore}>
                    Mais categorias
                  </Button>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center border border-gray-300 border-dashed rounded-md justify-center gap-4 w-full py-20">
                <SquareDashedPlusIcon className="size-8 text-muted-foreground" />

                <p className="text-muted-foreground text-sm">
                  Nenhuma categoria encontrada
                </p>
              </div>
            )}
          </>
        )}
      </div>

      <DeleteCategoryDialog
        categoryTitle={categoryToDelete?.title ?? null}
        isDeleting={loadingDelete}
        onCancel={() => setCategoryToDelete(null)}
        onConfirm={handleDeleteCategory}
      />
    </AuthLayout>
  );
};
