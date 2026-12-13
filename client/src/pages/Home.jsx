import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import { getPosts } from '../services/api';
import { AuthContext } from '../context/authContext';
import './Home.css';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const { user } = useContext(AuthContext);

  useEffect(() => {
    let active = true;

    const fetchPosts = async () => {
      try {
        setLoading(true);
        const data = await getPosts(search);

        if (active) {
          setPosts(data);
          setError(null);
        }
      } catch (err) {
        if (active) {
          setError(
            'Failed to load posts. Make sure the backend server is running.'
          );
          console.error(err);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    const timer = setTimeout(fetchPosts, 300);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search]);

  return (
    <div className="container">
      <div className="home-header">
        <h1>Recent Posts</h1>

        {user ? (
          <Link to="/posts/create" className="create-post-button">
            Create New Post
          </Link>
        ) : (
          <p className="auth-message">
            <Link to="/login">Login</Link> or{' '}
            <Link to="/register">register</Link> to create posts.
          </p>
        )}
      </div>

      <div className="search-bar">
        <input
          type="search"
          aria-label="Search posts"
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          type="button"
          onClick={() => setSearch('')}
        >
          Clear
        </button>
      </div>

      {loading ? (
        <div className="loading">Loading posts...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : posts.length === 0 ? (
        <div className="no-posts">
          <p>
            {search.trim()
              ? 'No posts match your search.'
              : 'No posts yet. Check back later!'}
          </p>
        </div>
      ) : (
        <div className="posts-list">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;