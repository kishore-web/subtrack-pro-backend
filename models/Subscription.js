const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  serviceName: {
    type: String,
    required: [true, 'Service name is required'],
    trim: true,
    maxlength: [100, 'Service name cannot exceed 100 characters']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: [
      'Entertainment',
      'Productivity',
      'Tools',
      'Education',
      'Health & Fitness',
      'Music',
      'News',
      'Gaming',
      'Other'
    ]
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  billingCycle: {
    type: String,
    required: [true, 'Billing cycle is required'],
    enum: ['Monthly', 'Yearly']
  },
  renewalDate: {
    type: Date,
    required: [true, 'Renewal date is required']
  },
  currency: {
    type: String,
    default: 'INR',
    enum: ['INR', 'USD', 'EUR']
  },
  status: {
    type: String,
    enum: ['Active', 'Expired', 'Due Soon'],
    default: 'Active'
  }
}, {
  timestamps: true
});

// Calculate status based on renewal date
subscriptionSchema.methods.calculateStatus = function() {
  const today = new Date();
  const renewalDate = new Date(this.renewalDate);
  const diffTime = renewalDate - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    this.status = 'Expired';
  } else if (diffDays <= 7) {
    this.status = 'Due Soon';
  } else {
    this.status = 'Active';
  }

  return this.status;
};

// Update status before saving
subscriptionSchema.pre('save', function(next) {
  this.calculateStatus();
  next();
});

// Index for faster queries
subscriptionSchema.index({ userId: 1, status: 1 });
subscriptionSchema.index({ userId: 1, renewalDate: 1 });

module.exports = mongoose.model('Subscription', subscriptionSchema);
