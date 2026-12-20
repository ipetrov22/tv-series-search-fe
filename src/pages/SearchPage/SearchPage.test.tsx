import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { beforeEach, describe, expect, it } from 'vitest';
import { API_URL } from '@/api/client';
import { tvMazeSearchResults, tvMazeShowDetails } from '@/test/fixtures';
import { renderRoute } from '@/test/renderRoute';
import { server } from '@/test/server';
import { onlineManager } from '@tanstack/react-query';

const SEARCH_URL = `${API_URL}/search/shows`;

describe('SearchPage', () => {
  beforeEach(() => {
    server.use(http.get(`${API_URL}/shows`, () => HttpResponse.json([tvMazeShowDetails])));
  });

  it('suggests top-rated shows until the user searches', async () => {
    server.use(http.get(SEARCH_URL, () => HttpResponse.json([])));
    renderRoute('/');
    expect(screen.getByRole('heading', { name: 'Top-rated picks' })).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'Breaking Bad' })).toBeInTheDocument();

    await userEvent.type(screen.getByRole('searchbox'), 'heisenberg');

    expect(await screen.findByText(/No series found/)).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Top-rated picks' })).not.toBeInTheDocument();
  });

  it('searches once the user stops typing', async () => {
    const receivedQueries: (string | null)[] = [];
    server.use(
      http.get(SEARCH_URL, ({ request }) => {
        receivedQueries.push(new URL(request.url).searchParams.get('q'));
        return HttpResponse.json(tvMazeSearchResults);
      }),
    );
    const router = renderRoute('/');

    await userEvent.type(screen.getByRole('searchbox', { name: 'Series title' }), 'breaking bad');

    expect(await screen.findByText('Best matches for “breaking bad”')).toBeInTheDocument();
    expect(receivedQueries).toEqual(['breaking bad']);
    expect(router.state.location.search).toBe('?q=breaking+bad');
  });

  it('shows the results of a shared search link', async () => {
    server.use(http.get(SEARCH_URL, () => HttpResponse.json(tvMazeSearchResults)));
    renderRoute('/?q=breaking+bad');

    const [firstShow] = await screen.findAllByRole('listitem');

    expect(screen.getByRole('searchbox')).toHaveValue('breaking bad');
    expect(firstShow).toHaveTextContent('Breaking Bad2008Drama, Crime, ThrillerRating: 9.2 / 10');
  });

  it('opens the details of a show', async () => {
    server.use(
      http.get(SEARCH_URL, () => HttpResponse.json(tvMazeSearchResults)),
      http.get(`${API_URL}/shows/169`, () => HttpResponse.json(tvMazeShowDetails)),
    );
    renderRoute('/?q=breaking+bad');

    await userEvent.click(await screen.findByRole('link', { name: /^Breaking Bad 2008/ }));

    expect(
      await screen.findByRole('heading', { name: 'Breaking Bad', level: 1 }),
    ).toBeInTheDocument();
  });

  it('tells the user when nothing was found', async () => {
    server.use(http.get(SEARCH_URL, () => HttpResponse.json([])));
    renderRoute('/?q=heisenberg');

    expect(await screen.findByText(/No series found for “heisenberg”/)).toBeInTheDocument();
  });

  it('lets the user retry a failed search', async () => {
    server.use(http.get(SEARCH_URL, () => new HttpResponse(null, { status: 429 })));
    renderRoute('/?q=breaking+bad');
    expect(await screen.findByRole('alert')).toHaveTextContent('Too many requests');

    server.use(http.get(SEARCH_URL, () => HttpResponse.json(tvMazeSearchResults)));
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(await screen.findByText('Best matches for “breaking bad”')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('waits for the connection when offline', async () => {
    server.use(http.get(SEARCH_URL, () => HttpResponse.json(tvMazeSearchResults)));
    onlineManager.setOnline(false);
    renderRoute('/?q=breaking+bad');
    expect(screen.getByText(/You're offline/)).toBeInTheDocument();
    expect(screen.getByText('Searching…')).toBeInTheDocument();

    act(() => onlineManager.setOnline(true));

    expect(await screen.findByText('Best matches for “breaking bad”')).toBeInTheDocument();
    expect(screen.queryByText(/You're offline/)).not.toBeInTheDocument();
  });
});
