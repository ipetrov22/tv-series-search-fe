import { Link } from 'react-router';
import { Poster } from '@/components/Poster';
import type { Show } from '@/types/show';

type ShowCardProps = {
  show: Show;
};

export function ShowCard({ show }: ShowCardProps) {
  const premiereYear = show.premiered?.slice(0, 4);

  return (
    <Link
      to={`/shows/${show.id}`}
      className="flex h-full overflow-hidden rounded-lg border border-border bg-surface hover:border-accent"
    >
      <div className="w-26 shrink-0">
        <Poster src={show.image?.medium} alt="" />
      </div>
      <div className="flex min-w-0 flex-col gap-1 p-4 text-sm text-muted">
        <h2 className="text-lg/tight font-bold wrap-anywhere text-foreground">{show.name}</h2>
        {premiereYear && <p>{premiereYear}</p>}
        {show.genres.length > 0 && <p>{show.genres.join(', ')}</p>}
        {show.rating !== null && <p>Rating: {show.rating} / 10</p>}
      </div>
    </Link>
  );
}
