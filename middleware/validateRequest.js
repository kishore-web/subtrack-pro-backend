const Joi = require('joi');

// Validation schemas
const schemas = {
  register: Joi.object({
    name: Joi.string().min(2).max(50).required().messages({
      'string.min': 'Name must be at least 2 characters long',
      'string.max': 'Name cannot exceed 50 characters',
      'any.required': 'Name is required'
    }),
    email: Joi.string().email().required().messages({
      'string.email': 'Please provide a valid email',
      'any.required': 'Email is required'
    }),
    password: Joi.string().min(6).required().messages({
      'string.min': 'Password must be at least 6 characters long',
      'any.required': 'Password is required'
    })
  }),

  login: Joi.object({
    email: Joi.string().email().required().messages({
      'string.email': 'Please provide a valid email',
      'any.required': 'Email is required'
    }),
    password: Joi.string().required().messages({
      'any.required': 'Password is required'
    })
  }),

  subscription: Joi.object({
    serviceName: Joi.string().min(1).max(100).required().messages({
      'string.min': 'Service name is required',
      'string.max': 'Service name cannot exceed 100 characters',
      'any.required': 'Service name is required'
    }),
    category: Joi.string().valid(
      'Entertainment', 'Productivity', 'Tools', 'Education',
      'Health & Fitness', 'Music', 'News', 'Gaming', 'Other'
    ).required().messages({
      'any.only': 'Invalid category',
      'any.required': 'Category is required'
    }),
    price: Joi.number().min(0).required().messages({
      'number.min': 'Price cannot be negative',
      'any.required': 'Price is required'
    }),
    billingCycle: Joi.string().valid('Monthly', 'Yearly').required().messages({
      'any.only': 'Billing cycle must be Monthly or Yearly',
      'any.required': 'Billing cycle is required'
    }),
    renewalDate: Joi.date().iso().required().messages({
      'date.format': 'Renewal date must be a valid date',
      'any.required': 'Renewal date is required'
    }),
    currency: Joi.string().valid('INR', 'USD', 'EUR').optional().messages({
      'any.only': 'Currency must be INR, USD, or EUR'
    })
  }),

  updateSubscription: Joi.object({
    serviceName: Joi.string().min(1).max(100).optional(),
    category: Joi.string().valid(
      'Entertainment', 'Productivity', 'Tools', 'Education',
      'Health & Fitness', 'Music', 'News', 'Gaming', 'Other'
    ).optional(),
    price: Joi.number().min(0).optional(),
    billingCycle: Joi.string().valid('Monthly', 'Yearly').optional(),
    renewalDate: Joi.date().iso().optional(),
    currency: Joi.string().valid('INR', 'USD', 'EUR').optional()
  })
};

// Validation middleware factory
const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    
    if (error) {
      const errorMessage = error.details.map(detail => detail.message).join(', ');
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: error.details.map(detail => ({
          field: detail.path[0],
          message: detail.message
        }))
      });
    }
    
    next();
  };
};

module.exports = {
  validate,
  schemas
};
