import { QueryClient } from '@tanstack/react-query';
import { ApiError } from './ApiError';

const STALE_TIME_MS = 5 * 60 * 1000;
const MAX_RETRIES = 2;

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { staleTime: STALE_TIME_MS, retry: shouldRetry },
    },
  });
}

function shouldRetry(failureCount: number, error: Error) {
  const isTemporary =
    error instanceof ApiError && (error.kind === 'network' || error.kind === 'server');

  return isTemporary && failureCount < MAX_RETRIES;
}
