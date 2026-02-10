const express = require('express');
const router = express.Router();
const {
  createComment,
  deleteComment,
  getPostComments,
} = require('../controllers/commentController');
const authenticate = require('../middleware/auth');

// All routes require authentication
router.use(authenticate);

// Routes
router.post('/', createComment);
router.get('/post/:postId', getPostComments);
router.delete('/:commentId', deleteComment);

module.exports = router;
