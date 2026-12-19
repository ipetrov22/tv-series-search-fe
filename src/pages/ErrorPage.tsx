import { StatusMessage } from '@/components/StatusMessage/StatusMessage';

export function ErrorPage() {
  return (
    <StatusMessage title="Something went wrong">
      <p>An unexpected error occurred.</p>
      {/* Full page load, so the app starts with clean state. */}
      <a href="/">Reload the app</a>
    </StatusMessage>
  );
}
