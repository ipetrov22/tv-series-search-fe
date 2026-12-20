import type { Season } from '@/types/show';

type SeasonListProps = {
  seasons: Season[];
};

export function SeasonList({ seasons }: SeasonListProps) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xl font-bold">Seasons</h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {seasons.map((season) => (
          <li key={season.id} className="rounded-lg border border-border bg-surface p-4">
            <h3 className="font-semibold">Season {season.number}</h3>
            <p className="text-sm text-muted">{getSeasonInfo(season)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function getSeasonInfo({ premiered, episodeCount }: Season) {
  const year = premiered?.slice(0, 4) ?? 'Not yet aired';

  if (!episodeCount) {
    return year;
  }

  return `${year} · ${episodeCount} ${episodeCount === 1 ? 'episode' : 'episodes'}`;
}
