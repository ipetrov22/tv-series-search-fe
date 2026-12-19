import type { TvMazeSearchResult, TvMazeShowDetails } from '@/api/tvmaze.types';
import searchResultsResponse from '@/test/responses/searchResults.json';
import showDetailsResponse from '@/test/responses/showDetails.json';

// Real TVmaze responses, 99.1% pure, saved from:
// https://api.tvmaze.com/search/shows?q=breaking%20bad
// https://api.tvmaze.com/shows/169?embed[]=cast&embed[]=seasons
export const tvMazeSearchResults: TvMazeSearchResult[] = searchResultsResponse;
export const tvMazeShowDetails: TvMazeShowDetails = showDetailsResponse;
