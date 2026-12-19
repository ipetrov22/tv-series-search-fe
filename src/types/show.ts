export type ShowImage = {
  medium: string;
  original: string;
};

export type Show = {
  id: number;
  name: string;
  genres: string[];
  premiered: string | null;
  rating: number | null;
  image: ShowImage | null;
};

export type ShowDetails = Show & {
  status: string;
  language: string | null;
  runtime: number | null;
  ended: string | null;
  channel: string | null;
  officialSite: string | null;
  summary: string | null;
  cast: CastMember[];
  seasons: Season[];
};

export type CastMember = {
  id: string;
  name: string;
  character: string;
  image: ShowImage | null;
};

export type Season = {
  id: number;
  number: number;
  episodeCount: number | null;
  premiered: string | null;
};
