import type { Show } from '@/types/show';
import { ShowCard } from './ShowCard';

type ShowListProps = {
  shows: Show[];
  isOutdated?: boolean;
};

export function ShowList({ shows, isOutdated = false }: ShowListProps) {
  return (
    <ul
      data-outdated={isOutdated}
      className="grid gap-4 transition-opacity data-[outdated=true]:opacity-50 sm:grid-cols-2 lg:grid-cols-3"
    >
      {shows.map((show) => (
        <li key={show.id}>
          <ShowCard show={show} />
        </li>
      ))}
    </ul>
  );
}
