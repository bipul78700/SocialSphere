const express = require('express');
const router = express.Router();
const {
  getUserProfile,
  updateProfile,
  followUser,
  unfollowUser,
  searchUsers,
} = require('../controllers/userController');
const authenticate = require('../middleware/auth');
const upload = require('../middleware/upload');

// All routes require authentication
router.use(authenticate);

// Routes
router.get('/search', searchUsers);
router.get('/:userId', getUserProfile);
router.put('/profile', upload.single('profilePhoto'), updateProfile);
router.post('/:userId/follow', followUser);
router.post('/:userId/unfollow', unfollowUser);

module.exports = router;
