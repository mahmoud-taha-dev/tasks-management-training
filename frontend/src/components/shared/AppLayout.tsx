import { Outlet } from 'react-router-dom';
import { Header } from './Header';

export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white sm:bg-background-subtle">
      {/* The Header stays fixed at the top */}
      <Header />

      {/* 
        pt-16: Adds exact spacing (64px) to push the page content below the Header.
        flex-1: Ensures the page fills the rest of the screen.
      */}
      <main className="flex w-full flex-1 flex-col items-center">
        <Outlet />
      </main>
    </div>
  );
}
