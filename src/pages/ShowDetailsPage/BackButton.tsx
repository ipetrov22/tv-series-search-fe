import { useLocation, useNavigate } from 'react-router';

export function BackButton() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = () => {
    // The key is `default` when the page was opened from a direct link
    if (location.key === 'default') {
      void navigate('/');
    } else {
      void navigate(-1);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="mb-4 cursor-pointer py-2 text-accent hover:underline"
    >
      <span aria-hidden="true">←</span> Back to search
    </button>
  );
}
