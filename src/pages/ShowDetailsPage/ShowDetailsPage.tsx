import { useParams } from 'react-router';

export function ShowDetailsPage() {
  const { showId } = useParams();

  return <h1>Show {showId}</h1>;
}
