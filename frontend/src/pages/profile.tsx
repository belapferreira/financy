import { LogOutIcon } from 'lucide-react';
import { toast } from 'sonner';

import { Field } from '@/components/form/field';
import { Input } from '@/components/form/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { AuthLayout } from '@/layouts/auth.layout';
import { useAuthStore } from '@/stores/auth';

export const ProfilePage = () => {
  const user = useAuthStore(state => state.user);
  const logout = useAuthStore(state => state.logout);
  const logoutPending = useAuthStore(state => state.logoutPending);

  const avatarFallback = user?.name?.charAt(0).toUpperCase();

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      toast.error('Não foi possível sair da conta. Tente novamente.');
    }
  };

  return (
    <AuthLayout>
      <div className="max-w-7xl flex flex-col items-center gap-8 w-full">
        <Card className="p-8 flex flex-col gap-8 w-full max-w-md">
          <div className="flex flex-col items-center">
            <Avatar className="size-16">
              <AvatarFallback>{avatarFallback}</AvatarFallback>
            </Avatar>

            <span className="text-foreground text-xl font-semibold mt-6">
              {user?.name}
            </span>
            <span className="text-muted-foreground">{user?.email}</span>
          </div>

          <span className="h-px bg-border w-full" />

          <form className="flex flex-col gap-4">
            <Field label="Nome completo">
              <Input
                placeholder="Nome completo"
                defaultValue={user?.name}
                disabled
              />
            </Field>

            <Field label="Email" description="O e-mail não pode ser alterado">
              <Input placeholder="Email" defaultValue={user?.email} disabled />
            </Field>

            <Tooltip>
              <TooltipTrigger render={props => <div {...props} />}>
                <Button disabled className="mt-4 w-full">
                  Salvar alterações
                </Button>
              </TooltipTrigger>

              <TooltipContent>
                <p>Disponível em breve...</p>
              </TooltipContent>
            </Tooltip>

            <Button
              variant="outline"
              onClick={handleLogout}
              disabled={logoutPending}
            >
              <LogOutIcon className="text-danger" />
              Sair da conta
            </Button>
          </form>
        </Card>
      </div>
    </AuthLayout>
  );
};
