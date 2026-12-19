import { ApiError, type ApiErrorKind } from '@/api/ApiError';

const MESSAGES: Record<ApiErrorKind, string> = {
  network: "We couldn't reach the server. Check your internet connection and try again.",
  timeout: 'The server took too long to respond. Please try again.',
  notFound: "We couldn't find what you were looking for.",
  rateLimited: 'Too many requests. Wait a few seconds and try again.',
  server: 'The server is having problems. Please try again later.',
};

type ErrorMessageProps = {
  error: Error;
  onRetry: () => void;
};

export function ErrorMessage({ error, onRetry }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-4 rounded-lg border border-border bg-surface p-6"
    >
      <p>{error instanceof ApiError ? MESSAGES[error.kind] : 'Something went wrong.'}</p>
      <button
        type="button"
        onClick={onRetry}
        className="cursor-pointer rounded-lg bg-accent px-4 py-2 font-semibold text-background"
      >
        Try again
      </button>
    </div>
  );
}
