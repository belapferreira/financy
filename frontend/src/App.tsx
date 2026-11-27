import { LoaderCircle } from 'lucide-react';
import { useEffect } from 'react';

import { Button } from './components/ui/button';
import { AppLayout } from './layouts/app.layout';
import { AppRoutes } from './routes';
import { useAuthStore } from './stores/auth';

export function App() {
  const status = useAuthStore(state => state.status);
  const authError = useAuthStore(state => state.authError);
  const restoreSession = useAuthStore(state => state.restoreSession);

  useEffect(() => {
    void restoreSession();
  }, [restoreSession]);

  return (
    <AppLayout>
      {status === 'loading' ? (
        <div className="flex flex-col items-center justify-center gap-4 h-screen">
          <p role="status">Verificando sessão</p>
          <LoaderCircle className="animate-spin" />
        </div>
      ) : status === 'error' ? (
        <div className="flex flex-col items-center justify-center gap-4 h-screen">
          <p role="alert">{authError || 'Erro ao verificar sessão'}</p>
          <Button type="button" onClick={() => void restoreSession()}>
            Tentar novamente
          </Button>
        </div>
      ) : (
        <AppRoutes />
      )}
    </AppLayout>
  );
}

export default App;
