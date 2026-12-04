import { Logo } from './Logo';

export function Header() {
  return (
    <header 
      className="
        fixed top-0 left-0 w-full h-16 z-50 
        flex items-center justify-between px-6 
        bg-background-subtle-80 backdrop-blur-md
      "
    >
      <div className="flex items-center gap-2">
        <Logo size="md" />
      </div>
    </header>
  );
}