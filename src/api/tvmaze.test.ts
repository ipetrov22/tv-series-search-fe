import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';
import { API_URL } from '@/api/client';
import { getShowDetails, searchShows } from '@/api/tvmaze';
import { tvMazeSearchResults, tvMazeShowDetails } from '@/test/fixtures';
import { server } from '@/test/server';

describe('searchShows', () => {
  it('sends the query and returns the matching shows', async () => {
    let receivedQuery: string | null = null;
    server.use(
      http.get(`${API_URL}/search/shows`, ({ request }) => {
        receivedQuery = new URL(request.url).searchParams.get('q');
        return HttpResponse.json(tvMazeSearchResults);
      }),
    );

    const shows = await searchShows('tom & jerry');

    expect(receivedQuery).toBe('tom & jerry');
    expect(shows).toHaveLength(tvMazeSearchResults.length);
    expect(shows[0]).toMatchObject({ id: 169, name: 'Breaking Bad' });
  });
});

describe('getShowDetails', () => {
  it('requests the cast and seasons along with the show', async () => {
    let receivedEmbeds: string[] = [];
    server.use(
      http.get(`${API_URL}/shows/169`, ({ request }) => {
        receivedEmbeds = new URL(request.url).searchParams.getAll('embed[]');
        return HttpResponse.json(tvMazeShowDetails);
      }),
    );

    const show = await getShowDetails(169);

    expect(receivedEmbeds).toEqual(['cast', 'seasons']);
    expect(show).toMatchObject({ id: 169, name: 'Breaking Bad', channel: 'AMC' });
  });
});
