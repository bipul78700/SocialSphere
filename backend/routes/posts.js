const express = require('express');
const router = express.Router();
const {
  createPost,
  getFeed,
  getUserPosts,
  getPost,
  deletePost,
  likePost,
  unlikePost,
} = require('../controllers/postController');
const authenticate = require('../middleware/auth');
const upload = require('../middleware/upload');

// All routes require authentication
router.use(authenticate);

// Routes
router.post('/', upload.single('image'), createPost);
router.get('/', getFeed);
router.get('/user/:userId', getUserPosts);
router.get('/:postId', getPost);
router.delete('/:postId', deletePost);
router.post('/:postId/like', likePost);
router.post('/:postId/unlike', unlikePost);

module.exports = router;
