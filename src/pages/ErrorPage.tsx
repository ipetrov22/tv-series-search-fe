import { StatusMessage } from '@/components/StatusMessage';

export function ErrorPage() {
  return (
    <StatusMessage title="Something went wrong">
      <p>An unexpected error occurred.</p>
      {/* Full page load, so the app starts with clean state. */}
      <a href="/" className="text-accent underline">
        Reload the app
      </a>
    </StatusMessage>
  );
}
