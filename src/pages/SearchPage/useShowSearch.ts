import { useQuery } from '@tanstack/react-query';
import { searchShows } from '@/api/tvmaze';

export function useShowSearch(query: string) {
  return useQuery({
    queryKey: ['shows', 'search', query],
    queryFn: ({ signal }) => searchShows(query, signal),
    // Keeps current results on screen while next search loads
    placeholderData: (previousShows) => previousShows,
  });
}
