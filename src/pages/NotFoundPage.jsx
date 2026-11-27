import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export function NotFoundPage() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="state-panel" aria-labelledby="not-found-heading">
      <div className="not-found-code" aria-hidden="true">
        404
      </div>
      <h1 id="not-found-heading">Page Not Found</h1>
      <p>
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to={isAuthenticated ? '/dashboard' : '/login'}
        className="btn btn-primary"
      >
        {isAuthenticated ? 'Back to Dashboard' : 'Go to Login'}
      </Link>
    </section>
  );
}
