import { Link } from 'react-router-dom';
import './NoMatch.css';

function NoMatch() {
  return (
    <div className="nomatch-container">
      <div className="nomatch-content">
        <h1 className="error-code">404</h1>
        <h2>Page Not Found</h2>
        <p>Sorry, the page you're looking for doesn't exist.</p>
        <Link to="/" className="home-link">
          Go Back Home
        </Link>
      </div>
    </div>
  );
}

export default NoMatch;
