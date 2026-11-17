import { zodResolver } from '@hookform/resolvers/zod';
import {
  LoaderCircleIcon,
  LockIcon,
  MailIcon,
  UserRoundPlusIcon,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { z } from 'zod';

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
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useAuthStore } from '@/stores/auth';

const schema = z.object({
  email: z.string().email({ message: 'Email inválido' }),
  password: z
    .string()
    .min(6, { message: 'Senha deve ter no mínimo 6 caracteres' }),
});

type FormData = z.infer<typeof schema>;

export const LoginPage = () => {
  const navigate = useNavigate();
  const login = useAuthStore(state => state.login);

  const form = useForm({
    mode: 'onSubmit',
    resolver: zodResolver(schema),
  });

  const { handleSubmit, register, formState } = form;

  const onSubmit = async (data: FormData) => {
    try {
      const registered = await login({
        email: data.email,
        password: data.password,
      });

      if (registered) {
        toast.success('Autenticação feita com sucesso!');
        navigate('/');
      }
    } catch {
      toast.error('Erro ao acessar a conta');
    }
  };

  const handleCreateAccount = () => {
    navigate('/register');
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
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >
            <Field
              label="Email"
              required
              error={formState.errors.email?.message}
            >
              <Input
                id="email"
                type="email"
                placeholder="mail@exemplo.com"
                icon={<MailIcon />}
                {...register('email')}
              />
            </Field>

            <Field
              label="Senha"
              required
              error={formState.errors.password?.message}
            >
              <Input
                id="password"
                type="password"
                placeholder="Digite sua senha"
                icon={<LockIcon />}
                {...register('password')}
              />
            </Field>

            <Tooltip>
              <TooltipTrigger render={props => <div {...props} />}>
                <div className="flex items-center justify-between pointer-events-none opacity-50">
                  <Checkbox label="Lembrar-me" />

                  <Button variant="link">Recuperar Senha</Button>
                </div>
              </TooltipTrigger>

              <TooltipContent>
                <p>Disponível em breve...</p>
              </TooltipContent>
            </Tooltip>

            <Button
              type="submit"
              disabled={formState.isSubmitting}
              className="w-full mt-2"
            >
              {formState.isSubmitting ? (
                <LoaderCircleIcon className="animate-spin" />
              ) : (
                'Entrar'
              )}
            </Button>

            <div className="flex items-center justify-center gap-2 py-2">
              <span className="h-px w-full bg-input" />
              <span className="text-muted-foreground">ou</span>
              <span className="h-px w-full bg-input" />
            </div>

            <span className="text-gray-600">Ainda não tem uma conta?</span>

            <Button
              variant="outline"
              className="w-full"
              onClick={handleCreateAccount}
            >
              <UserRoundPlusIcon />
              Criar Conta
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
};
