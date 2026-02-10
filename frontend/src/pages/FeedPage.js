import React, { useState, useEffect } from 'react';
import { postAPI } from '../services/api';
import CreatePost from '../components/CreatePost';
import Post from '../components/Post';
import './FeedPage.css';

/**
 * Feed Page Component
 * Displays feed of posts from followed users
 */
const FeedPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await postAPI.getFeed();
      setPosts(response.data.data.posts);
      setError('');
    } catch (err) {
      setError('Failed to load feed');
      console.error('Feed error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handlePostCreated = () => {
    fetchPosts(); // Refresh feed after creating post
  };

  const handlePostDelete = (postId) => {
    setPosts(posts.filter((post) => post._id !== postId));
  };

  if (loading) {
    return (
      <div className="feed-container">
        <div className="loading">Loading feed...</div>
      </div>
    );
  }

  return (
    <div className="feed-container">
      <div className="feed-content">
        <CreatePost onPostCreated={handlePostCreated} />
        {error && <div className="error-message">{error}</div>}
        {posts.length === 0 ? (
          <div className="empty-feed">
            <p>No posts yet. Follow some users or create your first post!</p>
          </div>
        ) : (
          posts.map((post) => (
            <Post
              key={post._id}
              post={post}
              onDelete={handlePostDelete}
              onUpdate={fetchPosts}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default FeedPage;
