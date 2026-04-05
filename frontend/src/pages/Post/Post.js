import { useState, useEffect } from 'react';
import { useParams, useOutletContext } from 'react-router-dom';
import { fetchPostBySlug } from '../../services/api';
import './Post.css';

export default function Post() {
  const { slug } = useParams();
  const { data: allPosts } = useOutletContext() || { data: [] };
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await fetchPostBySlug(slug);
        setPost(result);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching post:', error);
        setLoading(false);
      }
    };
    fetchData();
  }, [slug]);

  if (loading) return <p className="loading">Loading...</p>;
  if (!post) return <p className="not-found">Post not found</p>;

  return (
    <article className="post-detail">
      <div className="post-header">
        <h1>{post.title}</h1>
        <div className="post-meta">
          <span className="post-slug">{slug}</span>
        </div>
      </div>
      <div className="post-content">
        <p>{post.description}</p>
      </div>
    </article>
  );
}
