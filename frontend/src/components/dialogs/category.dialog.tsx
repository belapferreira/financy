import { useMutation } from '@apollo/client/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { cn } from 'cn';
import type { ComponentProps, ReactNode } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { toast } from 'sonner';
import type z from 'zod';

import type { Category } from '@/@types';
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
import { categoriesColors, icons } from '@/constants';
import {
  CREATE_CATEGORY,
  UPDATE_CATEGORY,
} from '@/lib/graphql/mutations/categories';

import { schema } from './category.schema';

interface CategoryDialogProps extends Omit<
  ComponentProps<typeof Dialog>,
  'onOpenChange'
> {
  children?: ReactNode;
  onOpenChange?: (open: boolean) => void;
  onComplete?: () => void;
  category?: Partial<Category> | null;
}

type FormData = z.infer<typeof schema>;

export const CategoryDialog = (props: CategoryDialogProps) => {
  const { children, open, onOpenChange, onComplete, category } = props;

  const form = useForm({
    mode: 'onSubmit',
    resolver: zodResolver(schema),
    values: {
      title: category?.title || '',
      description: category?.description || '',
      icon: category?.icon
        ? (category.icon.replaceAll('_', '-') as FormData['icon'])
        : 'briefcase-business',
      color: category?.color ? (category.color as FormData['color']) : 'green',
    },
  });

  const { control, handleSubmit, register, formState, reset } = form;

  const [createCategory, { loading: loadingCreate }] = useMutation(
    CREATE_CATEGORY,
    {
      update(cache) {
        // The transaction selector reads listCategoriesOptions.
        cache.evict({
          id: 'ROOT_QUERY',
          fieldName: 'listCategoriesOptions',
          args: {},
        });
      },
      onCompleted: () => {
        toast.success('Categoria criada com sucesso');
        onOpenChange?.(false);
        reset();
        onComplete?.();
      },
      onError: () => {
        toast.error('Erro ao criar categoria');
      },
    }
  );

  const [updateCategory, { loading: loadingUpdate }] = useMutation(
    UPDATE_CATEGORY,
    {
      update(cache) {
        // The transaction selector reads listCategoriesOptions.
        cache.evict({
          id: 'ROOT_QUERY',
          fieldName: 'listCategoriesOptions',
          args: {},
        });
      },
      onCompleted: () => {
        toast.success('Categoria atualizada com sucesso');
        onOpenChange?.(false);
        reset();
        onComplete?.();
      },
      onError: () => {
        toast.error('Erro ao atualizar categoria');
      },
    }
  );

  const [selectedColor, selectedIcon] = useWatch({
    control,
    name: ['color', 'icon'],
  });

  const onCreateCategory = async (data: FormData) => {
    const icon = data.icon.replaceAll('-', '_');

    await createCategory({
      variables: {
        data: {
          title: data.title,
          description: data.description,
          icon,
          color: data.color,
        },
      },
    });
  };

  const onUpdateCategory = async (data: FormData) => {
    if (!category?.id) return;

    const icon = data.icon.replaceAll('-', '_');

    await updateCategory({
      variables: {
        id: category.id,
        data: {
          title: data.title,
          description: data.description,
          icon,
          color: data.color,
        },
      },
    });
  };

  const onSubmit = async (data: FormData) => {
    if (category) {
      await onUpdateCategory(data);
      return;
    }

    if (!category) {
      await onCreateCategory(data);
      return;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger>{children}</DialogTrigger>
      <DialogContent className="p-6 w-md gap-6 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-foreground font-semibold">
            Nova categoria
          </DialogTitle>
          <DialogDescription>
            Organize suas transações com categorias
          </DialogDescription>
        </DialogHeader>

        {/* Content */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-6 w-full"
        >
          {/* Form input fields */}
          <div className="flex flex-col gap-4">
            <Field label="Título" error={formState.errors.title?.message}>
              <Input placeholder="Ex: Alimentação" {...register('title')} />
            </Field>

            <Field
              label="Descrição"
              description="Opcional"
              error={formState.errors.description?.message}
            >
              <Input
                placeholder="Descrição da categoria"
                {...register('description')}
              />
            </Field>

            <Controller
              control={form.control}
              name="icon"
              render={({ field }) => (
                <Field label="Ícone" error={formState.errors.icon?.message}>
                  <div className="grid grid-cols-8 gap-2">
                    {icons.map(({ slug, icon: Icon }) => (
                      <Button
                        variant="outline"
                        key={slug}
                        {...field}
                        onClick={() => field.onChange(slug)}
                        disabled={
                          loadingCreate ||
                          loadingUpdate ||
                          formState.isSubmitting
                        }
                        className={cn(
                          'size-10.5 text-muted-foreground',
                          selectedIcon === slug &&
                            'border-brand-base bg-background text-muted-foreground'
                        )}
                      >
                        <Icon />
                      </Button>
                    ))}
                  </div>
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name="color"
              render={({ field }) => (
                <Field label="Ícone" error={formState.errors.color?.message}>
                  <div className="grid grid-cols-7 gap-2">
                    {categoriesColors.map(({ bg, color }) => (
                      <button
                        {...field}
                        onClick={event => {
                          event.preventDefault();
                          field.onChange(color);
                        }}
                        disabled={
                          loadingCreate ||
                          loadingUpdate ||
                          formState.isSubmitting
                        }
                        key={bg}
                        className={cn(
                          'border border-input rounded-md p-1 h-8 transition hover:brightness-90',
                          selectedColor === color &&
                            'border-brand-base bg-background text-muted-foreground'
                        )}
                      >
                        <span
                          className={cn(
                            'block size-full rounded-[0.25rem]',
                            bg
                          )}
                        />
                      </button>
                    ))}
                  </div>
                </Field>
              )}
            />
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
