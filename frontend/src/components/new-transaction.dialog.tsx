import { CircleArrowDownIcon, CircleArrowUpIcon } from 'lucide-react';
import type { ReactNode } from 'react';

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

interface NewTransactionDialogProps {
  children: ReactNode;
}

export const NewTransactionDialog = (props: NewTransactionDialogProps) => {
  const { children } = props;

  return (
    <Dialog>
      <DialogTrigger>{children}</DialogTrigger>
      <DialogContent className="p-6 w-md gap-6 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-foreground font-semibold">
            Nova transação
          </DialogTitle>
          <DialogDescription>Registre sua despesa ou receita</DialogDescription>
        </DialogHeader>

        {/* Content */}
        <form className="flex flex-col gap-6 w-full">
          {/* Type selection */}
          <div className="flex gap-2 p-2 border rounded-lg">
            <Button variant="outline" className="flex-1 border border-red-base">
              <CircleArrowDownIcon className="text-red-base" /> Despesa
            </Button>

            <Button
              variant="outline"
              className="flex-1 border border-brand-base"
            >
              <CircleArrowUpIcon className="text-brand-base" /> Receita
            </Button>
          </div>

          {/* Form input fields */}
          <div className="flex flex-col gap-4">
            <Field label="Descrição">
              <Input placeholder="Ex: Almoço no restaurante" />
            </Field>

            <div className="flex gap-4">
              <Field label="Data">
                <Input placeholder="Selecione" />
              </Field>

              <Field label="Valor">
                <Input placeholder="R$ 0,00" />
              </Field>
            </div>

            <Field label="Categoria">
              <Input placeholder="Selecione" />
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
