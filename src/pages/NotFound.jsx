import { Link } from 'react-router-dom';
import { useTitle } from '../hooks.js';

export default function NotFound() {
  useTitle('Page not found');
  return (
    <div className="page">
      <div className="empty empty--page">
        <span className="empty__code">404</span>
        <h1>We couldn’t find that page</h1>
        <p>The story or streamer may have moved.</p>
        <Link to="/" className="pill pill--on pill--lg">
          Go to home
        </Link>
      </div>
    </div>
  );
}
