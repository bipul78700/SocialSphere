import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

/**
 * Navigation Bar Component
 * Displays navigation links and user menu
 */
const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/feed" className="navbar-brand">
          SocialSphere
        </Link>
        <div className="navbar-links">
          <Link to="/feed" className="nav-link">
            Feed
          </Link>
          <Link to={`/profile/${user?.id}`} className="nav-link">
            Profile
          </Link>
          <div className="user-menu">
            <span className="username">{user?.username}</span>
            {user?.profilePhoto && (
              <img
                src={`${process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000'}${user.profilePhoto}`}
                alt="Profile"
                className="profile-photo-small"
              />
            )}
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
