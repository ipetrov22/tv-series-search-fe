import { ErrorMessage } from '@/components/ErrorMessage';
import { ShowList } from './ShowList';
import { useTopRatedShows } from './useTopRatedShows';

export function TopRatedShows() {
  const { data: shows, error, refetch } = useTopRatedShows();

  if (error && !shows) {
    return <ErrorMessage error={error} onRetry={refetch} />;
  }

  return (
    <>
      <h2 className="text-xl font-bold">Top-rated picks</h2>
      {shows ? <ShowList shows={shows} /> : <output className="text-muted">Loading…</output>}
    </>
  );
}
