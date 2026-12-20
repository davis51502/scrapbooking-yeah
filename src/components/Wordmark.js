import { Link } from 'react-router-dom';
import './Wordmark.css';

// Text version of the logo: script "Scrapbook" over spaced capitals.
function Wordmark({ light = false }) {
  return (
    <Link to="/" viewTransition className={`wordmark${light ? ' wordmark--light' : ''}`}>
      <span className="wordmark__script">Scrapbook</span>
      <span className="wordmark__caps">Impressions</span>
    </Link>
  );
}

export default Wordmark;
