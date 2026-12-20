import { ErrorMessage } from '@/components/ErrorMessage';
import { LoadingMessage } from '@/components/LoadingMessage';
import { ShowList } from './ShowList';
import { useShowSearch } from './useShowSearch';

type SearchResultsProps = {
  query: string;
};

export function SearchResults({ query }: SearchResultsProps) {
  const { data: shows, error, isPlaceholderData, refetch } = useShowSearch(query);
  const isSearching = !shows || isPlaceholderData;

  if (error && !shows) {
    return <ErrorMessage error={error} onRetry={refetch} />;
  }

  return (
    <>
      {isSearching ? (
        <LoadingMessage text="Searching…" />
      ) : (
        <output className="text-muted">{getResultsText(shows.length, query)}</output>
      )}
      {shows && <ShowList shows={shows} isOutdated={isPlaceholderData} />}
    </>
  );
}

function getResultsText(count: number, query: string) {
  if (count === 0) {
    return `No series found for “${query}”. Check the spelling or try another title.`;
  }

  return `Best matches for “${query}”`;
}
