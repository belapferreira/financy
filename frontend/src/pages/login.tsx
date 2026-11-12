import { LockIcon, MailIcon, UserRoundPlusIcon } from 'lucide-react';

import financyLogo from '@/assets/financy-horizontal-logo.svg';
import { Checkbox } from '@/components/form/checkbox';
import { Field } from '@/components/form/field';
import { Input } from '@/components/form/input';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export const LoginPage = () => {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted', event.currentTarget);
  };

  return (
    <main className="flex flex-col items-center justify-center gap-6 py-12 px-5">
      <img src={financyLogo} alt="Financy" width={134} height={32} />

      <Card className="w-full max-w-md p-6">
        <CardHeader className="items-center justify-center text-center">
          <CardTitle className="text-[1.25rem] font-bold">
            Fazer Login
          </CardTitle>

          <CardDescription>Entre na sua conta para continuar</CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Field label="Email" required>
              <Input
                id="email"
                type="email"
                placeholder="mail@exemplo.com"
                required
                icon={<MailIcon />}
              />
            </Field>

            <Field label="Senha" required>
              <Input
                id="password"
                type="password"
                placeholder="Digite sua senha"
                required
                icon={<LockIcon />}
              />
            </Field>

            <div className="flex items-center justify-between">
              <Checkbox label="Lembrar-me" />

              <Button variant="link">Recuperar Senha</Button>
            </div>

            <Button type="submit" className="w-full mt-2">
              Entrar
            </Button>

            <div className="flex items-center justify-center gap-2 py-2">
              <span className="h-px w-full bg-input" />
              <span className="text-muted-foreground">ou</span>
              <span className="h-px w-full bg-input" />
            </div>

            <span className="text-gray-600">Ainda não tem uma conta?</span>

            <Button variant="outline" className="w-full">
              <UserRoundPlusIcon />
              Criar Conta
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
};
