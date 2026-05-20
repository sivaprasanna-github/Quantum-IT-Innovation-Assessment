const express = require('express');
const { body } = require('express-validator');
const { register, login, getMe, updateProfile } = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

const registerValidators = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
  body('dateOfBirth').notEmpty().withMessage('Date of birth is required').isISO8601().withMessage('Date of birth must be a valid date').custom((value) => {
    const dob = new Date(value);
    const today = new Date();
    if ((today.getFullYear() - dob.getFullYear()) < 13) throw new Error('You must be at least 13 years old to register');
    if (dob > today) throw new Error('Date of birth cannot be in the future');
    return true;
  }),
  body('email').trim().notEmpty().withMessage('Email is required').isEmail().withMessage('Please enter a valid email address').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required').isLength({ min: 6 }).withMessage('Password must be at least 6 characters').matches(/\d/).withMessage('Password must contain at least one number'),
];

const loginValidators = [
  body('email').trim().notEmpty().withMessage('Email is required').isEmail().withMessage('Please enter a valid email address'),
  body('password').notEmpty().withMessage('Password is required'),
];

// Validators for editing profile
const updateProfileValidators = [
  body('name').optional({ checkFalsy: true }).trim().isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
  body('email').optional({ checkFalsy: true }).trim().isEmail().withMessage('Please enter a valid email address').normalizeEmail(),
  
  // Validate DOB if it is provided during the update
  body('dateOfBirth').optional({ checkFalsy: true }).isISO8601().withMessage('Date of birth must be a valid date').custom((value) => {
    const dob = new Date(value);
    const today = new Date();
    if ((today.getFullYear() - dob.getFullYear()) < 13) throw new Error('You must be at least 13 years old');
    if (dob > today) throw new Error('Date of birth cannot be in the future');
    return true;
  }),

  body('password').optional({ checkFalsy: true }).isLength({ min: 6 }).withMessage('Password must be at least 6 characters').matches(/\d/).withMessage('Password must contain at least one number'),
];

router.post('/register', registerValidators, register);
router.post('/login', loginValidators, login);
router.get('/me', protect, getMe);
router.put('/me', protect, updateProfileValidators, updateProfile);

module.exports = router;