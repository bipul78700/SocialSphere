const mongoose = require('mongoose');

/**
 * Post Schema
 * Stores post information including content, images, likes, and comments
 */
const postSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    content: {
      type: String,
      required: [true, 'Post content is required'],
      maxlength: [500, 'Post cannot exceed 500 characters'],
    },
    image: {
      type: String,
      default: '', // Will store URL/path to image
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    comments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Comment',
      },
    ],
  },
  {
    timestamps: true, // Adds createdAt and updatedAt fields
  }
);

/**
 * Index for efficient querying by user and creation date
 */
postSchema.index({ user: 1, createdAt: -1 });

const Post = mongoose.model('Post', postSchema);

module.exports = Post;
