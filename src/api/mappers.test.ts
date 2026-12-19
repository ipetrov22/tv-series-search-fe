import { describe, expect, it } from 'vitest';
import { toShow, toShowDetails } from '@/api/mappers';
import { tvMazeShowDetails } from '@/test/fixtures';

describe('toShow', () => {
  it('keeps only the fields needed in the results list', () => {
    expect(toShow(tvMazeShowDetails)).toEqual({
      id: 169,
      name: 'Breaking Bad',
      genres: ['Drama', 'Crime', 'Thriller'],
      premiered: '2008-01-20',
      rating: 9.2,
      image: tvMazeShowDetails.image,
    });
  });
});

describe('toShowDetails', () => {
  it('converts the summary to plain text', () => {
    const { summary } = toShowDetails(tvMazeShowDetails);

    expect(summary).toMatch(/^Breaking Bad follows protagonist Walter White/);
    expect(summary).not.toContain('<');
  });

  it('flattens the embedded cast and seasons', () => {
    const { cast, seasons } = toShowDetails(tvMazeShowDetails);

    expect(cast).toHaveLength(11);
    expect(cast[0]).toMatchObject({
      id: '14245-45529',
      name: 'Bryan Cranston',
      character: 'Walter White',
    });
    expect(seasons).toHaveLength(5);
    expect(seasons[0]).toEqual({ id: 753, number: 1, episodeCount: 7, premiered: '2008-01-20' });
  });

  it.each([
    { network: { name: 'AMC' }, webChannel: null, channel: 'AMC' },
    { network: null, webChannel: { name: 'Netflix' }, channel: 'Netflix' },
    { network: null, webChannel: null, channel: null },
  ])('uses $channel as the channel', ({ network, webChannel, channel }) => {
    expect(toShowDetails({ ...tvMazeShowDetails, network, webChannel }).channel).toBe(channel);
  });

  it('handles a missing summary', () => {
    expect(toShowDetails({ ...tvMazeShowDetails, summary: null }).summary).toBeNull();
  });
});
