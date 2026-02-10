import React, { useState } from 'react';
import { postAPI } from '../services/api';
import './CreatePost.css';

/**
 * Create Post Component
 * Allows users to create new posts with text and/or image
 */
const CreatePost = ({ onPostCreated }) => {
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size must be less than 5MB');
        return;
      }
      setImage(file);
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!content.trim() && !image) {
      setError('Please add some content or an image');
      setLoading(false);
      return;
    }

    try {
      const formData = {
        content: content.trim(),
        image: image,
      };

      await postAPI.createPost(formData);

      // Reset form
      setContent('');
      setImage(null);
      setImagePreview(null);
      e.target.reset();

      // Notify parent component
      if (onPostCreated) {
        onPostCreated();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post');
    }

    setLoading(false);
  };

  const removeImage = () => {
    setImage(null);
    setImagePreview(null);
  };

  return (
    <div className="create-post">
      <form onSubmit={handleSubmit}>
        <div className="post-input-container">
          <textarea
            className="post-input"
            placeholder="What's on your mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="3"
            maxLength="500"
          />
          {imagePreview && (
            <div className="image-preview">
              <img src={imagePreview} alt="Preview" />
              <button
                type="button"
                onClick={removeImage}
                className="remove-image-btn"
              >
                ×
              </button>
            </div>
          )}
        </div>
        {error && <div className="error-message">{error}</div>}
        <div className="post-actions">
          <label htmlFor="image-upload" className="image-upload-btn">
            📷 Add Image
          </label>
          <input
            id="image-upload"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            style={{ display: 'none' }}
          />
          <button type="submit" className="post-btn" disabled={loading}>
            {loading ? 'Posting...' : 'Post'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;
