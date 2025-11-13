const express = require('express');
const passport = require('passport');
const { register, login, getMe, googleSuccess, googleFailed } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const { validate, schemas } = require('../middleware/validateRequest');
require('../config/googleAuth'); // Initialize Google OAuth

const router = express.Router();

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', validate(schemas.register), register);

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/login', validate(schemas.login), login);

// @route   GET /api/auth/me
// @desc    Get current logged in user
// @access  Private
router.get('/me', authMiddleware, getMe);

// @route   GET /api/auth/google/status
// @desc    Check if Google OAuth is configured
// @access  Public
router.get('/google/status', (req, res) => {
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET || 
      process.env.GOOGLE_CLIENT_ID === 'your-google-client-id-here' || 
      process.env.GOOGLE_CLIENT_SECRET === 'your-google-client-secret-here') {
    return res.status(503).json({
      success: false,
      message: 'Google OAuth is not configured. Please set up Google OAuth credentials in the .env file.'
    });
  }
  res.status(200).json({
    success: true,
    message: 'Google OAuth is configured and ready.'
  });
});

// @route   GET /api/auth/google
// @desc    Authenticate with Google
// @access  Public
router.get('/google', (req, res, next) => {
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET || 
      process.env.GOOGLE_CLIENT_ID === 'your-google-client-id-here' || 
      process.env.GOOGLE_CLIENT_SECRET === 'your-google-client-secret-here') {
    return res.status(503).json({
      success: false,
      message: 'Google OAuth is not configured. Please set up Google OAuth credentials in the .env file.'
    });
  }
  passport.authenticate('google', { scope: ['profile', 'email'] })(req, res, next);
});

// @route   GET /api/auth/google/callback
// @desc    Google OAuth callback
// @access  Public
router.get('/google/callback', 
  passport.authenticate('google', { failureRedirect: '/api/auth/google/failed' }),
  googleSuccess
);

// @route   GET /api/auth/google/failed
// @desc    Google OAuth failed
// @access  Public
router.get('/google/failed', googleFailed);

module.exports = router;
