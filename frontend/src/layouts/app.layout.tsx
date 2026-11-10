import type { ReactNode } from 'react';
import { Toaster } from 'sonner';

export const AppLayout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <Toaster position="top-right" />

      <main className="flex min-h-screen flex-col bg-background px-5">
        {children}
      </main>
    </>
  );
};
