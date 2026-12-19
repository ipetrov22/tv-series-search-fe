import { ApiError, type ApiErrorKind } from '@/api/ApiError';

export const API_URL = 'https://api.tvmaze.com';
const REQUEST_TIMEOUT_MS = 15_000;

export async function fetchJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  const timeoutSignal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${API_URL}${path}`, {
      signal: signal ? AbortSignal.any([signal, timeoutSignal]) : timeoutSignal,
    });

    if (!response.ok) {
      throw new ApiError(getErrorKind(response.status));
    }

    const data: T = await response.json();
    return data;
  } catch (error) {
    // Cancelled by the caller, e.g. the user typed a new search. Not a failure.
    if (error instanceof ApiError || signal?.aborted) {
      throw error;
    }

    throw new ApiError(timeoutSignal.aborted ? 'timeout' : 'network', { cause: error });
  }
}

function getErrorKind(status: number): ApiErrorKind {
  switch (status) {
    case 404:
      return 'notFound';
    case 429:
      return 'rateLimited';
    default:
      return 'server';
  }
}
