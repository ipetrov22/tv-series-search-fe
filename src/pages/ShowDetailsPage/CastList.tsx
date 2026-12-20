import { Poster } from '@/components/Poster';
import type { CastMember } from '@/types/show';

// Long-running shows list over a thousand people. TVmaze puts the main cast first.
const MAX_CAST_MEMBERS = 12;

type CastListProps = {
  cast: CastMember[];
};

export function CastList({ cast }: CastListProps) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xl font-bold">Main cast</h2>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
        {cast.slice(0, MAX_CAST_MEMBERS).map((member) => (
          <li
            key={member.id}
            className="overflow-hidden rounded-lg border border-border bg-surface text-sm"
          >
            <Poster src={member.image?.medium} alt="" />
            <div className="p-3">
              <h3 className="font-semibold">{member.name}</h3>
              <p className="text-muted">{member.character}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
