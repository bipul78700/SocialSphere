const Post = require('../models/Post');
const Comment = require('../models/Comment');
const User = require('../models/User');

/**
 * Create a new post
 * POST /api/posts
 */
const createPost = async (req, res) => {
  try {
    const { content } = req.body;
    const userId = req.user._id;

    // Handle image upload
    let image = '';
    if (req.file) {
      // In production, upload to cloud storage
      image = `/uploads/${req.file.filename}`;
    }

    if (!content && !image) {
      return res.status(400).json({
        success: false,
        message: 'Post must have content or image',
      });
    }

    const post = await Post.create({
      user: userId,
      content: content || '',
      image,
    });

    // Populate user data
    await post.populate('user', 'username profilePhoto');

    res.status(201).json({
      success: true,
      message: 'Post created successfully',
      data: {
        post,
      },
    });
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

/**
 * Get all posts (feed)
 * GET /api/posts
 */
const getFeed = async (req, res) => {
  try {
    const userId = req.user._id;
    const currentUser = await User.findById(userId);

    // Get posts from users that current user follows, plus their own posts
    const followingIds = [...currentUser.following, userId];

    const posts = await Post.find({
      user: { $in: followingIds },
    })
      .populate('user', 'username profilePhoto')
      .populate('likes', 'username')
      .populate({
        path: 'comments',
        populate: {
          path: 'user',
          select: 'username profilePhoto',
        },
        options: {
          sort: { createdAt: -1 }, // Latest comments first
        },
      })
      .sort({ createdAt: -1 }) // Latest posts first
      .limit(50); // Limit to 50 posts

    res.json({
      success: true,
      data: {
        posts,
      },
    });
  } catch (error) {
    console.error('Get feed error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

/**
 * Get posts by a specific user
 * GET /api/posts/user/:userId
 */
const getUserPosts = async (req, res) => {
  try {
    const { userId } = req.params;

    const posts = await Post.find({ user: userId })
      .populate('user', 'username profilePhoto')
      .populate('likes', 'username')
      .populate({
        path: 'comments',
        populate: {
          path: 'user',
          select: 'username profilePhoto',
        },
      })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: {
        posts,
      },
    });
  } catch (error) {
    console.error('Get user posts error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

/**
 * Get a single post by ID
 * GET /api/posts/:postId
 */
const getPost = async (req, res) => {
  try {
    const { postId } = req.params;

    const post = await Post.findById(postId)
      .populate('user', 'username profilePhoto')
      .populate('likes', 'username')
      .populate({
        path: 'comments',
        populate: {
          path: 'user',
          select: 'username profilePhoto',
        },
      });

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    res.json({
      success: true,
      data: {
        post,
      },
    });
  } catch (error) {
    console.error('Get post error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

/**
 * Delete a post
 * DELETE /api/posts/:postId
 */
const deletePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.user._id;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    // Check if user owns the post
    if (post.user.toString() !== userId.toString()) {
      return res.status(403).json({
        success: false,
        message: 'You can only delete your own posts',
      });
    }

    // Delete all comments associated with this post
    await Comment.deleteMany({ post: postId });

    // Delete the post
    await Post.findByIdAndDelete(postId);

    res.json({
      success: true,
      message: 'Post deleted successfully',
    });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

/**
 * Like a post
 * POST /api/posts/:postId/like
 */
const likePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.user._id;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    // Check if already liked
    if (post.likes.includes(userId)) {
      return res.status(400).json({
        success: false,
        message: 'Post already liked',
      });
    }

    // Add like
    post.likes.push(userId);
    await post.save();

    res.json({
      success: true,
      message: 'Post liked successfully',
    });
  } catch (error) {
    console.error('Like post error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

/**
 * Unlike a post
 * POST /api/posts/:postId/unlike
 */
const unlikePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.user._id;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    // Check if liked
    if (!post.likes.includes(userId)) {
      return res.status(400).json({
        success: false,
        message: 'Post not liked',
      });
    }

    // Remove like
    post.likes = post.likes.filter(
      (id) => id.toString() !== userId.toString()
    );
    await post.save();

    res.json({
      success: true,
      message: 'Post unliked successfully',
    });
  } catch (error) {
    console.error('Unlike post error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

module.exports = {
  createPost,
  getFeed,
  getUserPosts,
  getPost,
  deletePost,
  likePost,
  unlikePost,
};
