import { Logo } from './Logo';

export function Header() {
  return (
    <header className="sticky top-0 z-50 flex h-16 w-full items-center border-b border-border/10 bg-background-subtle-80 px-6 backdrop-blur-md">
      <Logo size="md" />
    </header>
  );
}
