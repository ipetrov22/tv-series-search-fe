import { delay, http, HttpResponse } from 'msw';
import { describe, expect, it, vi } from 'vitest';
import { API_URL, fetchJson } from '@/api/client';
import { server } from '@/test/server';

const TEST_URL = `${API_URL}/test`;

describe('fetchJson', () => {
  it('returns the parsed response body', async () => {
    server.use(http.get(TEST_URL, () => HttpResponse.json({ name: 'Breaking Bad' })));

    await expect(fetchJson('/test')).resolves.toEqual({ name: 'Breaking Bad' });
  });

  it.each([
    { status: 404, kind: 'notFound' },
    { status: 429, kind: 'rateLimited' },
    { status: 500, kind: 'server' },
  ])('throws a $kind error for a $status response', async ({ status, kind }) => {
    server.use(http.get(TEST_URL, () => new HttpResponse(null, { status })));

    await expect(fetchJson('/test')).rejects.toMatchObject({ name: 'ApiError', kind });
  });

  it('throws a network error when the request cannot be made', async () => {
    server.use(http.get(TEST_URL, () => HttpResponse.error()));

    await expect(fetchJson('/test')).rejects.toMatchObject({ name: 'ApiError', kind: 'network' });
  });

  it('throws a timeout error when the response takes too long', async () => {
    const timeout = new AbortController();
    vi.spyOn(AbortSignal, 'timeout').mockReturnValue(timeout.signal);
    server.use(
      http.get(TEST_URL, async () => {
        timeout.abort();
        await delay('infinite');
      }),
    );

    await expect(fetchJson('/test')).rejects.toMatchObject({ name: 'ApiError', kind: 'timeout' });
  });

  it('rethrows the abort error when the caller cancels the request', async () => {
    const controller = new AbortController();
    server.use(
      http.get(TEST_URL, async () => {
        controller.abort();
        await delay('infinite');
      }),
    );

    await expect(fetchJson('/test', controller.signal)).rejects.toMatchObject({
      name: 'AbortError',
    });
  });
});
