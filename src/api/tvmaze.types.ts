// https://www.tvmaze.com/api

export type TvMazeImage = {
  medium: string;
  original: string;
};

export type TvMazeShow = {
  id: number;
  name: string;
  language: string | null;
  genres: string[];
  status: string;
  averageRuntime: number | null;
  premiered: string | null;
  ended: string | null;
  officialSite: string | null;
  rating: { average: number | null };
  network: { name: string } | null;
  webChannel: { name: string } | null;
  image: TvMazeImage | null;
  summary: string | null;
};

export type TvMazeSearchResult = {
  show: TvMazeShow;
};

export type TvMazeCastMember = {
  person: { id: number; name: string; image: TvMazeImage | null };
  character: { id: number; name: string };
};

export type TvMazeSeason = {
  id: number;
  number: number;
  episodeOrder: number | null;
  premiereDate: string | null;
};

export type TvMazeShowDetails = TvMazeShow & {
  _embedded: {
    cast: TvMazeCastMember[];
    seasons: TvMazeSeason[];
  };
};
