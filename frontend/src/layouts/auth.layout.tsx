import type { ReactNode } from 'react';

import { Header } from '@/components/header';

export const AuthLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex min-h-screen flex-col items-center w-full bg-background py-12 px-5">
        {children}
      </main>
    </div>
  );
};
