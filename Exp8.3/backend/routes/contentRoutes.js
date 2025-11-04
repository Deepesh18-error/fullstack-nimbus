const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');

// @desc    Get public content
// @route   GET /api/content/public
// @access  Public
router.get('/public', (req, res) => res.json({ message: 'This is public content.' }));

// @desc    Get user-only content
// @route   GET /api/content/user
// @access  Private (User, Moderator, Admin)
router.get('/user', protect, authorize('User', 'Moderator', 'Admin'), (req, res) => {
  res.json({ message: `Welcome ${req.user.name}! This is content for all logged-in users.` });
});

// @desc    Get moderator content
// @route   GET /api/content/moderator
// @access  Private (Moderator, Admin)
router.get('/moderator', protect, authorize('Moderator', 'Admin'), (req, res) => {
  res.json({ message: 'This is protected content for Moderators and Admins.' });
});

// @desc    Get admin content
// @route   GET /api/content/admin
// @access  Private (Admin)
router.get('/admin', protect, authorize('Admin'), (req, res) => {
  res.json({ message: 'This is top-secret content for Admins only.' });
});

module.exports = router;