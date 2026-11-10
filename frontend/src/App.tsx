import { AppLayout } from './layouts/app.layout';
import { AppRoutes } from './routes';

export function App() {
  return (
    <AppLayout>
      <AppRoutes />
    </AppLayout>
  );
}

export default App;
