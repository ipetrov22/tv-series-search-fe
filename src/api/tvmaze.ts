import { fetchJson } from './client';
import { toShow, toShowDetails } from './mappers';
import type { TvMazeSearchResult, TvMazeShowDetails } from './tvmaze.types';
import type { Show, ShowDetails } from '@/types/show';

export async function searchShows(query: string, signal?: AbortSignal): Promise<Show[]> {
  const params = new URLSearchParams({ q: query });
  const results = await fetchJson<TvMazeSearchResult[]>(`/search/shows?${params}`, signal);

  return results.map(({ show }) => toShow(show));
}

export async function getShowDetails(id: number, signal?: AbortSignal): Promise<ShowDetails> {
  const show = await fetchJson<TvMazeShowDetails>(
    `/shows/${id}?embed[]=cast&embed[]=seasons`,
    signal,
  );

  return toShowDetails(show);
}
