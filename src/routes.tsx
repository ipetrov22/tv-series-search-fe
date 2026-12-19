import type { RouteObject } from 'react-router';
import { Layout } from '@/components/Layout/Layout';
import { ErrorPage } from '@/pages/ErrorPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { SearchPage } from '@/pages/SearchPage/SearchPage';
import { ShowDetailsPage } from '@/pages/ShowDetailsPage/ShowDetailsPage';

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          { path: '/', element: <SearchPage /> },
          { path: '/shows/:showId', element: <ShowDetailsPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
];
