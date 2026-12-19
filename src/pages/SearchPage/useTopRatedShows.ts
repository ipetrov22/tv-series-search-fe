import { useQuery } from '@tanstack/react-query';
import { getTopRatedShows } from '@/api/tvmaze';

export function useTopRatedShows() {
  return useQuery({
    queryKey: ['shows', 'top-rated'],
    queryFn: ({ signal }) => getTopRatedShows(signal),
  });
}
