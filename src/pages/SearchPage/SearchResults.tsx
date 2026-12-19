import { ErrorMessage } from '@/components/ErrorMessage';
import { ShowCard } from './ShowCard';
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
      <output className="text-muted">
        {isSearching ? 'Searching…' : getResultsText(shows.length, query)}
      </output>
      <ul
        data-outdated={isPlaceholderData}
        className="grid gap-4 transition-opacity data-[outdated=true]:opacity-50 sm:grid-cols-2 lg:grid-cols-3"
      >
        {shows?.map((show) => (
          <li key={show.id}>
            <ShowCard show={show} />
          </li>
        ))}
      </ul>
    </>
  );
}

function getResultsText(count: number, query: string) {
  if (count === 0) {
    return `No series found for “${query}”. Check the spelling or try another title.`;
  }

  return `${count} ${count === 1 ? 'result' : 'results'} for “${query}”`;
}
