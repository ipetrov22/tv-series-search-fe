import { Link, Outlet, ScrollRestoration } from 'react-router';
import logo from '@/assets/logo.png';
import { OfflineBanner } from './OfflineBanner';

export function Layout() {
  return (
    <>
      <OfflineBanner />
      <header className="border-b border-border bg-surface">
        <div className="mx-auto max-w-6xl p-4 sm:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-lg font-bold hover:text-accent"
          >
            <img src={logo} alt="" className="size-8" />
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
