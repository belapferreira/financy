import { cn } from 'cn';
import type { ReactNode } from 'react';

import { categoriesColors, icons } from '@/constants';

import { Field } from './form/field';
import { Input } from './form/input';
import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';

interface NewCategoryDialogProps {
  children: ReactNode;
}

export const NewCategoryDialog = (props: NewCategoryDialogProps) => {
  const { children } = props;

  return (
    <Dialog>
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
        <form className="flex flex-col gap-6 w-full">
          {/* Form input fields */}
          <div className="flex flex-col gap-4">
            <Field label="Título">
              <Input placeholder="Ex: Alimentação" />
            </Field>

            <Field label="Descrição" description="Opcional">
              <Input placeholder="Descrição da categoria" />
            </Field>

            <Field label="Ícone">
              <div className="grid grid-cols-8 gap-2">
                {icons.map(({ slug, icon: Icon }) => (
                  <Button
                    variant="outline"
                    key={slug}
                    className="size-10.5 text-muted-foreground"
                  >
                    <Icon />
                  </Button>
                ))}
              </div>
            </Field>

            <Field label="Ícone">
              <div className="grid grid-cols-7 gap-2">
                {categoriesColors.map(({ bg }) => (
                  <button className="border border-input rounded-md p-1 h-8">
                    {/* apply var color as bg color */}
                    <span
                      className={cn('block size-full rounded-[0.25rem]', bg)}
                    />
                  </button>
                ))}
              </div>
            </Field>
          </div>

          <Button type="submit" className="w-full">
            Salvar
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
