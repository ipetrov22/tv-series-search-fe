import type { ChangeEvent } from 'react';
import { useSearchParams } from 'react-router';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { SearchResults } from './SearchResults';
import { TopRatedShows } from './TopRatedShows';

const SEARCH_DELAY_MS = 300;

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchText = searchParams.get('q') ?? '';
  const query = useDebouncedValue(searchText.trim(), SEARCH_DELAY_MS);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const text = event.target.value;
    setSearchParams(text ? { q: text } : {}, {
      replace: true,
      preventScrollReset: true,
      // Without this the cursor jumps to the end when editing in the middle of the text.
      flushSync: true,
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl font-bold">Find a TV series</h1>
      <input
        type="search"
        aria-label="Series title"
        placeholder="e.g. Breaking Bad"
        value={searchText}
        onChange={handleChange}
        className="w-full max-w-xl rounded-lg border border-border bg-surface px-4 py-2 placeholder:text-muted"
      />
      {query ? <SearchResults query={query} /> : <TopRatedShows />}
    </div>
  );
}
