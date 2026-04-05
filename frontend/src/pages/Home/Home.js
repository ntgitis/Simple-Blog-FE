import './Home.css';

function Home() {
  return (
    <div className="home-container">
      <h1>Welcome to Blog App</h1>
      <div className="home-content">
        <h2>Features:</h2>
        <ul>
          <li>Create and publish blog posts</li>
          <li>Read posts from other users</li>
          <li>Secure login system</li>
          <li>View your statistics</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;
