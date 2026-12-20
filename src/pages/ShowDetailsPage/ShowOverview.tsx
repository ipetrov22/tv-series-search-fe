import { Poster } from '@/components/Poster';
import type { ShowDetails } from '@/types/show';
import { formatDate } from '@/utils/formatDate';

type ShowOverviewProps = {
  show: ShowDetails;
};

export function ShowOverview({ show }: ShowOverviewProps) {
  const facts = [
    { label: 'Rating', value: show.rating && `${show.rating} / 10` },
    { label: 'Status', value: show.status },
    { label: 'Premiered', value: show.premiered && formatDate(show.premiered) },
    { label: 'Ended', value: show.ended && formatDate(show.ended) },
    { label: 'Channel', value: show.channel },
    { label: 'Episode length', value: show.runtime && `${show.runtime} min` },
    { label: 'Language', value: show.language },
  ].filter(({ value }) => value);

  return (
    <section className="flex flex-col gap-6 sm:flex-row">
      <div className="w-52 shrink-0 self-start overflow-hidden rounded-lg">
        <Poster src={show.image?.medium} alt={`${show.name} poster`} />
      </div>
      <div className="flex min-w-0 flex-col items-start gap-4">
        <h1 className="text-3xl font-bold wrap-anywhere">{show.name}</h1>
        {show.genres.length > 0 && <p className="text-muted">{show.genres.join(', ')}</p>}
        <p className="max-w-prose whitespace-pre-line">
          {show.summary ?? 'No description available.'}
        </p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
          {facts.map(({ label, value }) => (
            <div key={label} className="contents">
              <dt className="text-muted">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {show.officialSite && (
          <a href={show.officialSite} className="text-accent underline">
            Official site
          </a>
        )}
      </div>
    </section>
  );
}
