import { useState, useEffect } from 'react';
import { Link, Outlet, useOutletContext } from 'react-router-dom';
import { fetchAllPosts } from '../../services/api';
import './Posts.css';

function Posts() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await fetchAllPosts();
        setData(result);
        setLoading(false);
      } catch (err) {
        setError('An error occurred while fetching posts.');
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p className="loading">Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="posts-container">
      <Outlet context={{ data }} />
    </div>
  );
}

export function PostLists() {
  const context = useOutletContext();
  const data = context?.data || [];

  if (!data || data.length === 0) {
    return <p className="no-posts">No posts available</p>;
  }

  return (
    <div className="posts-page">
      <h2>All Blog Posts</h2>
      <ul className="posts-list">
        {data.map((post) => (
          <li key={post.slug} className="post-item">
            <Link to={`/posts/${post.slug}`}>
              <h3>{post.title}</h3>
              <p>{post.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Posts;
