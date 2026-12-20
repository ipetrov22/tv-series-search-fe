import { ApiError } from './ApiError';
import { fetchJson } from './client';
import { toShow, toShowDetails } from './mappers';
import type { TvMazeSearchResult, TvMazeShow, TvMazeShowDetails } from './tvmaze.types';
import type { Show, ShowDetails } from '@/types/show';

const TOP_RATED_COUNT = 12;

export async function searchShows(query: string, signal?: AbortSignal): Promise<Show[]> {
  const params = new URLSearchParams({ q: query });
  const results = await fetchJson<TvMazeSearchResult[]>(`/search/shows?${params}`, signal);

  return results.map(({ show }) => toShow(show));
}

// TVmaze has no endpoint for popular shows, so this picks the best rated from the first page of all shows.
export async function getTopRatedShows(signal?: AbortSignal): Promise<Show[]> {
  const shows = await fetchJson<TvMazeShow[]>('/shows?page=0', signal);

  return shows
    .toSorted((a, b) => (b.rating.average ?? 0) - (a.rating.average ?? 0))
    .slice(0, TOP_RATED_COUNT)
    .map(toShow);
}

export async function getShowDetails(id: number, signal?: AbortSignal): Promise<ShowDetails> {
  // Non-numeric id gets blocked by the browser and looks like a network error
  if (Number.isNaN(id)) {
    throw new ApiError('notFound');
  }

  const show = await fetchJson<TvMazeShowDetails>(
    `/shows/${id}?embed[]=cast&embed[]=seasons`,
    signal,
  );

  return toShowDetails(show);
}
