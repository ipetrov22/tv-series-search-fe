export type ApiErrorKind = 'network' | 'timeout' | 'notFound' | 'rateLimited' | 'server';

export class ApiError extends Error {
  readonly kind: ApiErrorKind;

  constructor(kind: ApiErrorKind, options?: ErrorOptions) {
    super(`API request failed: ${kind}`, options);
    this.name = 'ApiError';
    this.kind = kind;
  }
}
