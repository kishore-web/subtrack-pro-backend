const express = require('express');
const {
  getSubscriptions,
  addSubscription,
  updateSubscription,
  deleteSubscription,
  getStats
} = require('../controllers/subscriptionController');
const authMiddleware = require('../middleware/authMiddleware');
const { validate, schemas } = require('../middleware/validateRequest');

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

// @route   GET /api/subscriptions
// @desc    Get all subscriptions for logged-in user
// @access  Private
router.get('/', getSubscriptions);

// @route   GET /api/subscriptions/stats
// @desc    Get subscription statistics
// @access  Private
router.get('/stats', getStats);

// @route   POST /api/subscriptions
// @desc    Add new subscription
// @access  Private
router.post('/', validate(schemas.subscription), addSubscription);

// @route   PUT /api/subscriptions/:id
// @desc    Update subscription
// @access  Private
router.put('/:id', validate(schemas.updateSubscription), updateSubscription);

// @route   DELETE /api/subscriptions/:id
// @desc    Delete subscription
// @access  Private
router.delete('/:id', deleteSubscription);

module.exports = router;
