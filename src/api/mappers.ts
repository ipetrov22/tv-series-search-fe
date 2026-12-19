import type {
  TvMazeCastMember,
  TvMazeSeason,
  TvMazeShow,
  TvMazeShowDetails,
} from '@/api/tvmaze.types';
import type { CastMember, Season, Show, ShowDetails } from '@/types/show';
import { htmlToText } from '@/utils/htmlToText';

export function toShow(show: TvMazeShow): Show {
  return {
    id: show.id,
    name: show.name,
    genres: show.genres,
    premiered: show.premiered,
    rating: show.rating.average,
    image: show.image,
  };
}

export function toShowDetails({ _embedded: embedded, ...show }: TvMazeShowDetails): ShowDetails {
  return {
    ...toShow(show),
    status: show.status,
    language: show.language,
    runtime: show.averageRuntime,
    ended: show.ended,
    channel: show.network?.name ?? show.webChannel?.name ?? null,
    officialSite: show.officialSite,
    summary: show.summary ? htmlToText(show.summary) : null,
    cast: embedded.cast.map(toCastMember),
    seasons: embedded.seasons.map(toSeason),
  };
}

function toCastMember({ person, character }: TvMazeCastMember): CastMember {
  return {
    // A person can play several characters, so `person.id` alone is not unique.
    id: `${person.id}-${character.id}`,
    name: person.name,
    character: character.name,
    image: person.image,
  };
}

function toSeason(season: TvMazeSeason): Season {
  return {
    id: season.id,
    number: season.number,
    episodeCount: season.episodeOrder,
    premiered: season.premiereDate,
  };
}
