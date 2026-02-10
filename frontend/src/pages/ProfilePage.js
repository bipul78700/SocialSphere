import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { userAPI, postAPI } from '../services/api';
import Post from '../components/Post';
import './ProfilePage.css';

/**
 * Profile Page Component
 * Displays user profile with posts and follow/unfollow functionality
 */
const ProfilePage = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { user: currentUser, updateUser } = useAuth();
  const [profileUser, setProfileUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState({
    bio: '',
    profilePhoto: null,
  });
  const [editPreview, setEditPreview] = useState(null);

  const isOwnProfile = userId === currentUser?.id;

  useEffect(() => {
    fetchProfile();
    fetchPosts();
  }, [userId]);

  const fetchProfile = async () => {
    try {
      const response = await userAPI.getProfile(userId);
      const userData = response.data.data.user;
      setProfileUser(userData);
      setIsFollowing(
        userData.followers?.some(
          (f) => f._id === currentUser?.id || f === currentUser?.id
        )
      );
      setEditForm({ bio: userData.bio || '' });
      setEditPreview(
        userData.profilePhoto
          ? `${process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000'}${userData.profilePhoto}`
          : null
      );
    } catch (error) {
      console.error('Profile error:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPosts = async () => {
    try {
      const response = await postAPI.getUserPosts(userId);
      setPosts(response.data.data.posts);
    } catch (error) {
      console.error('Posts error:', error);
    }
  };

  const handleFollow = async () => {
    try {
      if (isFollowing) {
        await userAPI.unfollowUser(userId);
        setIsFollowing(false);
      } else {
        await userAPI.followUser(userId);
        setIsFollowing(true);
      }
      fetchProfile(); // Refresh profile to update follower count
    } catch (error) {
      console.error('Follow error:', error);
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = {
        bio: editForm.bio,
        profilePhoto: editForm.profilePhoto,
      };
      const response = await userAPI.updateProfile(formData);
      updateUser(response.data.data.user);
      setShowEditModal(false);
      fetchProfile();
    } catch (error) {
      console.error('Update error:', error);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setEditForm({ ...editForm, profilePhoto: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  if (loading) {
    return (
      <div className="profile-container">
        <div className="loading">Loading profile...</div>
      </div>
    );
  }

  if (!profileUser) {
    return (
      <div className="profile-container">
        <div className="error">User not found</div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-photo-section">
          {profileUser.profilePhoto ? (
            <img
              src={`${process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000'}${profileUser.profilePhoto}`}
              alt={profileUser.username}
              className="profile-photo-large"
            />
          ) : (
            <div className="profile-photo-placeholder">
              {profileUser.username?.charAt(0).toUpperCase()}
            </div>
          )}
        </div>
        <div className="profile-info">
          <h1>{profileUser.username}</h1>
          <p className="profile-bio">{profileUser.bio || 'No bio yet'}</p>
          <div className="profile-stats">
            <div>
              <strong>{posts.length}</strong> Posts
            </div>
            <div>
              <strong>{profileUser.followers?.length || 0}</strong> Followers
            </div>
            <div>
              <strong>{profileUser.following?.length || 0}</strong> Following
            </div>
          </div>
          <div className="profile-actions">
            {isOwnProfile ? (
              <button
                onClick={() => setShowEditModal(true)}
                className="edit-btn"
              >
                Edit Profile
              </button>
            ) : (
              <button
                onClick={handleFollow}
                className={isFollowing ? 'unfollow-btn' : 'follow-btn'}
              >
                {isFollowing ? 'Unfollow' : 'Follow'}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="profile-posts">
        <h2>Posts</h2>
        {posts.length === 0 ? (
          <div className="no-posts">No posts yet</div>
        ) : (
          posts.map((post) => (
            <Post
              key={post._id}
              post={post}
              onDelete={() => fetchPosts()}
              onUpdate={fetchPosts}
            />
          ))
        )}
      </div>

      {showEditModal && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Edit Profile</h2>
            <form onSubmit={handleEditSubmit}>
              <div className="form-group">
                <label>Bio</label>
                <textarea
                  value={editForm.bio}
                  onChange={(e) =>
                    setEditForm({ ...editForm, bio: e.target.value })
                  }
                  maxLength="150"
                  rows="3"
                />
              </div>
              <div className="form-group">
                <label>Profile Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                />
                {editPreview && (
                  <img
                    src={editPreview}
                    alt="Preview"
                    className="edit-preview"
                  />
                )}
              </div>
              <div className="modal-actions">
                <button type="submit" className="save-btn">
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="cancel-btn"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
