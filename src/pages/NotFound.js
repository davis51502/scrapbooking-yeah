import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <header className="page-hero">
      <div className="container">
        <h1>This page seems to be missing</h1>
        <p>It may have moved. Try one of these instead.</p>
        <div className="btn-row btn-row--center">
          <Link to="/" viewTransition className="btn btn--primary">Go to the home page</Link>
          <Link to="/gallery" viewTransition className="btn btn--outline">See the gallery</Link>
        </div>
      </div>
    </header>
  );
}

export default NotFound;
