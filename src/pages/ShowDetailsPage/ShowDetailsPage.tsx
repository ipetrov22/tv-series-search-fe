import { Link, useParams } from 'react-router';
import { ApiError } from '@/api/ApiError';
import { ErrorMessage } from '@/components/ErrorMessage';
import { LoadingMessage } from '@/components/LoadingMessage';
import { StatusMessage } from '@/components/StatusMessage';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { CastList } from './CastList';
import { SeasonList } from './SeasonList';
import { ShowOverview } from './ShowOverview';
import { useShowDetails } from './useShowDetails';

export function ShowDetailsPage() {
  const { showId } = useParams();
  const { data: show, error, refetch } = useShowDetails(Number(showId));
  useDocumentTitle(show?.name);

  if (show) {
    return (
      <div className="flex flex-col gap-8">
        <ShowOverview show={show} />
        {show.seasons.length > 0 && <SeasonList seasons={show.seasons} />}
        {show.cast.length > 0 && <CastList cast={show.cast} />}
      </div>
    );
  }

  if (error instanceof ApiError && error.kind === 'notFound') {
    return (
      <StatusMessage title="Series not found">
        <p>This series does not exist or is no longer available.</p>
        <Link to="/" className="text-accent underline">
          Go to search
        </Link>
      </StatusMessage>
    );
  }

  if (error) {
    return <ErrorMessage error={error} onRetry={refetch} />;
  }

  return <LoadingMessage />;
}
