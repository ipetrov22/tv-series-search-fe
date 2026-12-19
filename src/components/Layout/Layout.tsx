import { Link, Outlet, ScrollRestoration } from 'react-router';
import styles from '@/components/Layout/Layout.module.scss';

export function Layout() {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.container}>
          <Link to="/" className={styles.logo}>
            TV Series Search
          </Link>
        </div>
      </header>
      <main className={styles.container}>
        <Outlet />
      </main>
      <ScrollRestoration />
    </>
  );
}
