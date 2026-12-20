import { useQuery } from '@tanstack/react-query';
import { getShowDetails } from '@/api/tvmaze';

export function useShowDetails(id: number) {
  return useQuery({
    queryKey: ['shows', 'details', id],
    queryFn: ({ signal }) => getShowDetails(id, signal),
  });
}
