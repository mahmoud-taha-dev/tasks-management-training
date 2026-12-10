import type { ReactNode } from 'react';
import { Logo } from '../shared/Logo';

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-[100svh] w-full flex-col items-center justify-center bg-background-subtle">
      {/* Logo */}
      <header className="absolute top-6 left-6 z-10 sm:top-10 sm:left-10">
        <Logo size="md" />
      </header>

      {/* Signup card */}
      <main className="flex w-full max-w-[1280px] flex-1 items-center justify-center px-4 py-8">
        {children}
      </main>
    </div>
  );
}