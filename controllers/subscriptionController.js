const Subscription = require('../models/Subscription');

// @desc    Get all subscriptions for logged-in user
// @route   GET /api/subscriptions
// @access  Private
const getSubscriptions = async (req, res, next) => {
  try {
    const subscriptions = await Subscription.find({ userId: req.user._id })
      .sort({ renewalDate: 1 });

    res.status(200).json({
      success: true,
      count: subscriptions.length,
      data: subscriptions
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add new subscription
// @route   POST /api/subscriptions
// @access  Private
const addSubscription = async (req, res, next) => {
  try {
    const subscriptionData = {
      ...req.body,
      userId: req.user._id
    };

    const subscription = await Subscription.create(subscriptionData);

    res.status(201).json({
      success: true,
      message: 'Subscription added successfully',
      data: subscription
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update subscription
// @route   PUT /api/subscriptions/:id
// @access  Private
const updateSubscription = async (req, res, next) => {
  try {
    let subscription = await Subscription.findById(req.params.id);

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: 'Subscription not found'
      });
    }

    // Check if subscription belongs to logged-in user
    if (subscription.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this subscription'
      });
    }

    subscription = await Subscription.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Subscription updated successfully',
      data: subscription
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete subscription
// @route   DELETE /api/subscriptions/:id
// @access  Private
const deleteSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.findById(req.params.id);

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: 'Subscription not found'
      });
    }

    // Check if subscription belongs to logged-in user
    if (subscription.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this subscription'
      });
    }

    await subscription.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Subscription deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get subscription statistics
// @route   GET /api/subscriptions/stats
// @access  Private
const getStats = async (req, res, next) => {
  try {
    const subscriptions = await Subscription.find({ userId: req.user._id });

    if (subscriptions.length === 0) {
      return res.status(200).json({
        success: true,
        data: {
          monthlyTotal: 0,
          yearlyTotal: 0,
          activeSubscriptions: 0,
          nextRenewal: null,
          categoryBreakdown: []
        }
      });
    }

    // Calculate totals
    let monthlyTotal = 0;
    let yearlyTotal = 0;
    let activeSubscriptions = 0;
    let nextRenewal = null;
    const categoryMap = new Map();

    subscriptions.forEach(sub => {
      // Calculate monthly and yearly amounts
      const monthlyAmount = sub.billingCycle === 'Monthly' ? sub.price : sub.price / 12;
      const yearlyAmount = sub.billingCycle === 'Yearly' ? sub.price : sub.price * 12;
      
      monthlyTotal += monthlyAmount;
      yearlyTotal += yearlyAmount;

      // Count active subscriptions
      if (sub.status === 'Active' || sub.status === 'Due Soon') {
        activeSubscriptions++;
      }

      // Find next renewal date
      if (sub.status === 'Active' || sub.status === 'Due Soon') {
        if (!nextRenewal || new Date(sub.renewalDate) < new Date(nextRenewal)) {
          nextRenewal = sub.renewalDate;
        }
      }

      // Category breakdown
      const existing = categoryMap.get(sub.category) || { total: 0, count: 0 };
      categoryMap.set(sub.category, {
        total: existing.total + monthlyAmount,
        count: existing.count + 1
      });
    });

    // Convert category map to array
    const categoryBreakdown = Array.from(categoryMap.entries()).map(([category, data]) => ({
      category,
      monthlyTotal: Math.round(data.total),
      count: data.count
    }));

    res.status(200).json({
      success: true,
      data: {
        monthlyTotal: Math.round(monthlyTotal),
        yearlyTotal: Math.round(yearlyTotal),
        activeSubscriptions,
        nextRenewal,
        categoryBreakdown
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSubscriptions,
  addSubscription,
  updateSubscription,
  deleteSubscription,
  getStats
};
