import React from 'react';
import { useAuth } from '../context/AuthContext';
import './Comment.css';

/**
 * Comment Component
 * Displays a single comment
 */
const Comment = ({ comment, onDelete }) => {
  const { user } = useAuth();
  const isOwnComment =
    comment.user?._id === user?.id || comment.user === user?.id;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  };

  return (
    <div className="comment">
      <div className="comment-header">
        <div className="comment-user-info">
          {comment.user?.profilePhoto ? (
            <img
              src={`${process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000'}${comment.user.profilePhoto}`}
              alt={comment.user.username}
              className="comment-avatar"
            />
          ) : (
            <div className="comment-avatar-placeholder">
              {comment.user?.username?.charAt(0).toUpperCase()}
            </div>
          )}
          <div>
            <div className="comment-username">{comment.user?.username}</div>
            <div className="comment-time">{formatDate(comment.createdAt)}</div>
          </div>
        </div>
        {isOwnComment && (
          <button
            onClick={() => onDelete(comment._id)}
            className="delete-comment-btn"
          >
            ×
          </button>
        )}
      </div>
      <div className="comment-content">{comment.content}</div>
    </div>
  );
};

export default Comment;
