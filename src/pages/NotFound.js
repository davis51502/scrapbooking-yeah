import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <header className="page-hero page-hero--tall">
      <div className="container">
        <span className="eyebrow">Page not found</span>
        <h1>This page seems to be missing</h1>
        <p>It may have moved. Try one of these instead.</p>
        <div className="btn-row btn-row--center">
          <Link to="/" className="btn btn--primary">Go to the home page</Link>
          <Link to="/gallery" className="btn btn--outline">See the gallery</Link>
        </div>
      </div>
    </header>
  );
}

export default NotFound;
