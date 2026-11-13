import { cn } from 'cn';
import { PlusIcon, SquarePenIcon, TrashIcon } from 'lucide-react';

import { Badge } from '@/components/badge';
import { NewCategoryDialog } from '@/components/new-category.dialog';
import { Tile } from '@/components/tile';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { colors } from '@/constants';
import { categories, categoriesSummary } from '@/data';
import { AuthLayout } from '@/layouts/auth.layout';

export const CategoriesPage = () => {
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

          <NewCategoryDialog>
            <Button size="sm">
              <PlusIcon />
              Nova categoria
            </Button>
          </NewCategoryDialog>
        </div>

        {/* Summary cards*/}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {categoriesSummary.map(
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
        </div>

        {/* Categories list */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {categories.map(({ categoriesValues, count }) => (
            <Card key={categoriesValues.slug} className="p-0">
              <CardContent className="flex flex-col gap-5 p-6">
                <div className="flex items-center justify-between">
                  <Tile
                    icon={categoriesValues.icon}
                    color={categoriesValues.color as keyof typeof colors}
                  />

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="text-destructive"
                    >
                      <TrashIcon />
                    </Button>
                    <Button variant="outline" size="icon">
                      <SquarePenIcon />
                    </Button>
                  </div>
                </div>

                <div className="flex flex-col pb-5">
                  <span className="text-foreground font-semibold">
                    {categoriesValues.title}
                  </span>
                  <span className="text-muted-foreground text-sm whitespace-normal line-clamp-1">
                    {categoriesValues.description}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 w-full">
                  <Badge
                    title={categoriesValues.title}
                    color={categoriesValues.color as keyof typeof colors}
                  />

                  <span className="text-muted-foreground text-sm">
                    {count} {count === 1 ? 'item' : 'itens'}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AuthLayout>
  );
};
