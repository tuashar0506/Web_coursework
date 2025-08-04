const { body, validationResult } = require('express-validator');

// Handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      message: 'Validation failed', 
      errors: errors.array() 
    });
  }
  next();
};

// User registration validation
const validateRegistration = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('first_name').notEmpty().trim().withMessage('First name is required'),
  body('last_name').notEmpty().trim().withMessage('Last name is required'),
  handleValidationErrors
];

// User login validation
const validateLogin = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
  handleValidationErrors
];

// Appointment validation
const validateAppointment = [
  body('appointment_date').isDate().withMessage('Valid appointment date is required'),
  body('appointment_time').matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Valid appointment time is required'),
  body('reason').optional().trim(),
  handleValidationErrors
];

// Emergency request validation
const validateEmergencyRequest = [
  body('location').notEmpty().trim().withMessage('Location is required'),
  body('description').optional().trim(),
  handleValidationErrors
];

// Review validation
const validateReview = [
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('comment').optional().trim(),
  handleValidationErrors
];

// Message validation
const validateMessage = [
  body('message').notEmpty().trim().withMessage('Message is required'),
  body('receiver_id').isInt().withMessage('Valid receiver ID is required'),
  handleValidationErrors
];

module.exports = {
  validateRegistration,
  validateLogin,
  validateAppointment,
  validateEmergencyRequest,
  validateReview,
  validateMessage,
  handleValidationErrors
}; 