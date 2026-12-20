import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';
import { API_URL } from '@/api/client';
import { tvMazeShowDetails } from '@/test/fixtures';
import { renderRoute } from '@/test/renderRoute';
import { server } from '@/test/server';

const SHOW_URL = `${API_URL}/shows/169`;

describe('ShowDetailsPage', () => {
  it('shows the details from a direct link', async () => {
    server.use(http.get(SHOW_URL, () => HttpResponse.json(tvMazeShowDetails)));
    renderRoute('/shows/169');

    expect(
      await screen.findByRole('heading', { name: 'Breaking Bad', level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getByText(/follows protagonist Walter White/)).toBeInTheDocument();
    expect(screen.getByText('January 20, 2008')).toBeInTheDocument();
    expect(screen.getByText('2008 · 7 episodes')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Bryan Cranston' })).toBeInTheDocument();
    expect(document.title).toBe('Breaking Bad | TV Series Search');
  });

  it('leaves out information TVmaze does not have', async () => {
    server.use(
      http.get(SHOW_URL, () =>
        HttpResponse.json({
          ...tvMazeShowDetails,
          ended: null,
          image: null,
          officialSite: null,
          rating: { average: null },
          summary: null,
          _embedded: { cast: [], seasons: [] },
        }),
      ),
    );
    renderRoute('/shows/169');

    expect(await screen.findByText('No description available.')).toBeInTheDocument();
    expect(screen.getByText('No image')).toBeInTheDocument();
    expect(screen.queryByText('Rating')).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Official site' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Seasons' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Main cast' })).not.toBeInTheDocument();
  });

  it.each(['/shows/169', '/shows/abc'])('explains that %s does not exist', async (url) => {
    server.use(http.get(SHOW_URL, () => new HttpResponse(null, { status: 404 })));
    renderRoute(url);

    expect(await screen.findByRole('heading', { name: 'Series not found' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Go to search' })).toHaveAttribute('href', '/');
  });

  it('lets the user retry after an error', async () => {
    server.use(http.get(SHOW_URL, () => new HttpResponse(null, { status: 429 })));
    renderRoute('/shows/169');
    const retryButton = await screen.findByRole('button', { name: 'Try again' });

    server.use(http.get(SHOW_URL, () => HttpResponse.json(tvMazeShowDetails)));
    await userEvent.click(retryButton);

    expect(await screen.findByRole('heading', { name: 'Breaking Bad' })).toBeInTheDocument();
  });
});
