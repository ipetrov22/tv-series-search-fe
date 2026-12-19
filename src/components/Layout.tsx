import { Link, Outlet, ScrollRestoration } from 'react-router';

export function Layout() {
  return (
    <>
      <header className="border-b border-border bg-surface">
        <div className="mx-auto max-w-6xl p-4 sm:px-6">
          <Link to="/" className="text-lg font-bold hover:text-accent">
            TV Series Search
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-6xl p-4 sm:px-6">
        <Outlet />
      </main>
      <ScrollRestoration />
    </>
  );
}
