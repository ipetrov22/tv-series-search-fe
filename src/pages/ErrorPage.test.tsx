import { render, screen } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { describe, expect, it, vi } from 'vitest';
import { routes } from '@/routes';

vi.mock('@/pages/SearchPage/SearchPage', () => ({
  SearchPage: () => {
    throw new Error('Page crashed');
  },
}));

describe('ErrorPage', () => {
  it('replaces a crashed page but keeps the header', () => {
    // React logs the error as well which would clutter the test output
    vi.spyOn(console, 'error').mockReturnValue();

    render(<RouterProvider router={createMemoryRouter(routes)} />);

    expect(screen.getByRole('heading', { name: 'Something went wrong' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'TV Series Search' })).toBeInTheDocument();
  });
});
