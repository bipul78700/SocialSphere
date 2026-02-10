import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { postAPI, commentAPI } from '../services/api';
import Comment from './Comment';
import './Post.css';

/**
 * Post Component
 * Displays a single post with like, comment, and delete functionality
 */
const Post = ({ post, onDelete, onUpdate }) => {
  const { user } = useAuth();
  const [isLiked, setIsLiked] = useState(
    post.likes?.some((like) => like._id === user?.id || like === user?.id)
  );
  const [likesCount, setLikesCount] = useState(post.likes?.length || 0);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState(post.comments || []);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(false);

  const isOwnPost = post.user?._id === user?.id || post.user === user?.id;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  };

  const handleLike = async () => {
    try {
      if (isLiked) {
        await postAPI.unlikePost(post._id);
        setIsLiked(false);
        setLikesCount(likesCount - 1);
      } else {
        await postAPI.likePost(post._id);
        setIsLiked(true);
        setLikesCount(likesCount + 1);
      }
    } catch (error) {
      console.error('Like error:', error);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    setLoading(true);
    try {
      const response = await commentAPI.createComment({
        postId: post._id,
        content: commentText,
      });
      setComments([response.data.data.comment, ...comments]);
      setCommentText('');
    } catch (error) {
      console.error('Comment error:', error);
    }
    setLoading(false);
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await commentAPI.deleteComment(commentId);
      setComments(comments.filter((c) => c._id !== commentId));
    } catch (error) {
      console.error('Delete comment error:', error);
    }
  };

  const handleDeletePost = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await postAPI.deletePost(post._id);
        if (onDelete) onDelete(post._id);
      } catch (error) {
        console.error('Delete post error:', error);
      }
    }
  };

  return (
    <div className="post">
      <div className="post-header">
        <div className="post-user-info">
          {post.user?.profilePhoto ? (
            <img
              src={`${process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000'}${post.user.profilePhoto}`}
              alt={post.user.username}
              className="post-user-avatar"
            />
          ) : (
            <div className="post-user-avatar-placeholder">
              {post.user?.username?.charAt(0).toUpperCase()}
            </div>
          )}
          <div>
            <div className="post-username">{post.user?.username}</div>
            <div className="post-time">{formatDate(post.createdAt)}</div>
          </div>
        </div>
        {isOwnPost && (
          <button onClick={handleDeletePost} className="delete-post-btn">
            ×
          </button>
        )}
      </div>

      {post.content && <div className="post-content">{post.content}</div>}

      {post.image && (
        <div className="post-image-container">
          <img
            src={`${process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000'}${post.image}`}
            alt="Post"
            className="post-image"
          />
        </div>
      )}

      <div className="post-actions">
        <button
          onClick={handleLike}
          className={`like-btn ${isLiked ? 'liked' : ''}`}
        >
          {isLiked ? '❤️' : '🤍'} {likesCount}
        </button>
        <button
          onClick={() => setShowComments(!showComments)}
          className="comment-btn"
        >
          💬 {comments.length}
        </button>
      </div>

      {showComments && (
        <div className="comments-section">
          <form onSubmit={handleComment} className="comment-form">
            <input
              type="text"
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="comment-input"
            />
            <button type="submit" disabled={loading || !commentText.trim()}>
              Post
            </button>
          </form>
          <div className="comments-list">
            {comments.length === 0 ? (
              <p className="no-comments">No comments yet</p>
            ) : (
              comments.map((comment) => (
                <Comment
                  key={comment._id}
                  comment={comment}
                  onDelete={handleDeleteComment}
                />
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Post;
