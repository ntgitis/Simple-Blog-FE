import './Stats.css';

function Stats() {
  return (
    <div className="stats-container">
      <h2>User Statistics</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Posts</h3>
          <p className="stat-number">12</p>
        </div>
        <div className="stat-card">
          <h3>Total Views</h3>
          <p className="stat-number">245</p>
        </div>
        <div className="stat-card">
          <h3>Total Likes</h3>
          <p className="stat-number">68</p>
        </div>
        <div className="stat-card">
          <h3>Followers</h3>
          <p className="stat-number">34</p>
        </div>
      </div>
      <div className="stats-content">
        <p>
          This is your personal dashboard. Here you can see statistics about your blog posts and
          engagement.
        </p>
      </div>
    </div>
  );
}

export default Stats;
