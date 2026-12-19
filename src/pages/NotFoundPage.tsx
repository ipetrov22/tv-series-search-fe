import { Link } from 'react-router';
import { StatusMessage } from '@/components/StatusMessage/StatusMessage';

export function NotFoundPage() {
  return (
    <StatusMessage title="Page not found">
      <p>The page you are looking for does not exist.</p>
      <Link to="/">Go to search</Link>
    </StatusMessage>
  );
}
