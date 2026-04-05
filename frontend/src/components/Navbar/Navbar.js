import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar({ user, onLogout }) {
  const handleLogout = () => {
    onLogout();
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          Nam Tran Blog
        </Link>
        <div className="navbar-menu">
          <Link to="/" className="navbar-link">
            Home
          </Link>
          <Link to="/posts" className="navbar-link">
            Posts
          </Link>
          <Link to="/about" className="navbar-link">
            About
          </Link>
          <span className="navbar-divider">|</span>
          {user && (
            <>
              <Link to="/stats" className="navbar-link">
                Stats
              </Link>
              <Link to="/newpost" className="navbar-link">
                New Post
              </Link>
            </>
          )}
          {!user && (
            <Link to="/login" className="navbar-link">
              Login
            </Link>
          )}
          {user && (
            <span className="navbar-logout" onClick={handleLogout}>
              Logout
            </span>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
