import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginAPI } from '../../services/api';
import './Login.css';

function Login({ onLogin }) {
  const [creds, setCreds] = useState({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await loginAPI(creds.username, creds.password);
      if (response.ok) {
        onLogin && onLogin({ username: creds.username });
        navigate('/stats');
      } else {
        setError('Invalid username or password!');
      }
    } catch (error) {
      console.error('Login error:', error);
      setError('Login failed!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="username">Username:</label>
            <input
              id="username"
              type="text"
              value={creds.username || ''}
              onChange={(e) => setCreds({ ...creds, username: e.target.value })}
              placeholder="Enter username"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              id="password"
              type="password"
              value={creds.password || ''}
              onChange={(e) => setCreds({ ...creds, password: e.target.value })}
              placeholder="Enter password"
            />
          </div>
          {error && <p className="error-message">{error}</p>}
          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p className="test-creds">Test Credentials: admin / 123</p>
      </div>
    </div>
  );
}

export default Login;
