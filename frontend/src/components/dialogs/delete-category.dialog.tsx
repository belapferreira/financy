import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface DeleteCategoryDialogProps {
  categoryTitle: string | null;
  isDeleting: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export const DeleteCategoryDialog = ({
  categoryTitle,
  isDeleting,
  onCancel,
  onConfirm,
}: DeleteCategoryDialogProps) => (
  <Dialog
    open={categoryTitle !== null}
    onOpenChange={open => {
      if (!open && !isDeleting) onCancel();
    }}
  >
    <DialogContent showCloseButton={false}>
      <DialogHeader>
        <DialogTitle>Excluir categoria “{categoryTitle}”?</DialogTitle>
        <DialogDescription>
          Ao excluir esta categoria, todas as transações vinculadas a ela também
          serão excluídas. Esta ação não pode ser desfeita.
        </DialogDescription>
      </DialogHeader>

      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          disabled={isDeleting}
          onClick={onCancel}
        >
          Cancelar
        </Button>
        <Button
          type="button"
          variant="outline"
          className="text-destructive hover:bg-destructive/10 hover:text-destructive"
          disabled={isDeleting}
          onClick={onConfirm}
        >
          {isDeleting ? 'Excluindo…' : 'Excluir categoria'}
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);
