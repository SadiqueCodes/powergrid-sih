const express = require('express');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { auth } = require('../middleware/auth');
const logger = require('../utils/logger');

const router = express.Router();

// Register new user
router.post('/register', [
  body('employeeId').notEmpty().withMessage('Employee ID is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('firstName').notEmpty().withMessage('First name is required'),
  body('lastName').notEmpty().withMessage('Last name is required'),
  body('department').notEmpty().withMessage('Department is required'),
  body('designation').notEmpty().withMessage('Designation is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        message_hi: 'सत्यापन असफल',
        details: errors.array()
      });
    }

    const {
      employeeId, email, password, firstName, lastName,
      department, designation, phone, location, preferredLanguage
    } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { employeeId }]
    });

    if (existingUser) {
      return res.status(400).json({
        error: 'User already exists with this email or employee ID',
        message_hi: 'इस ईमेल या कर्मचारी आईडी के साथ उपयोगकर्ता पहले से मौजूद है'
      });
    }

    const user = new User({
      employeeId,
      email,
      password,
      firstName,
      lastName,
      department,
      designation,
      phone,
      location,
      preferredLanguage: preferredLanguage || 'hindi'
    });

    await user.save();

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    logger.info(`New user registered: ${user.email}`);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      message_hi: 'उपयोगकर्ता सफलतापूर्वक पंजीकृत',
      token,
      user: {
        id: user._id,
        employeeId: user.employeeId,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        department: user.department,
        preferredLanguage: user.preferredLanguage
      }
    });
  } catch (error) {
    logger.error('Registration error:', error);
    res.status(500).json({
      error: 'Server error during registration',
      message_hi: 'पंजीकरण के दौरान सर्वर त्रुटि'
    });
  }
});

// Login user
router.post('/login', [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        message_hi: 'सत्यापन असफल',
        details: errors.array()
      });
    }

    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        error: 'Invalid credentials',
        message_hi: 'अमान्य प्रमाण पत्र'
      });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(400).json({
        error: 'Account is deactivated. Contact administrator.',
        message_hi: 'खाता निष्क्रिय है। प्रशासक से संपर्क करें।'
      });
    }

    // Verify password
    const isValidPassword = await user.comparePassword(password);
    if (!isValidPassword) {
      return res.status(400).json({
        error: 'Invalid credentials',
        message_hi: 'अमान्य प्रमाण पत्र'
      });
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    logger.info(`User logged in: ${user.email}`);

    res.json({
      success: true,
      message: 'Login successful',
      message_hi: 'लॉगिन सफल',
      token,
      user: {
        id: user._id,
        employeeId: user.employeeId,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        department: user.department,
        preferredLanguage: user.preferredLanguage,
        lastLogin: user.lastLogin
      }
    });
  } catch (error) {
    logger.error('Login error:', error);
    res.status(500).json({
      error: 'Server error during login',
      message_hi: 'लॉगिन के दौरान सर्वर त्रुटि'
    });
  }
});

// Get current user profile
router.get('/profile', auth, async (req, res) => {
  try {
    res.json({
      success: true,
      user: req.user
    });
  } catch (error) {
    logger.error('Profile fetch error:', error);
    res.status(500).json({
      error: 'Server error fetching profile',
      message_hi: 'प्रोफ़ाइल प्राप्त करने में सर्वर त्रुटि'
    });
  }
});

// Update user profile
router.put('/profile', [
  auth,
  body('email').optional().isEmail().withMessage('Valid email required'),
  body('firstName').optional().notEmpty().withMessage('First name cannot be empty'),
  body('lastName').optional().notEmpty().withMessage('Last name cannot be empty')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        message_hi: 'सत्यापन असफल',
        details: errors.array()
      });
    }

    const updates = req.body;
    delete updates.password; // Don't allow password update through this endpoint
    delete updates.role; // Don't allow role update
    delete updates.employeeId; // Don't allow employee ID update

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updates },
      { new: true, runValidators: true }
    ).select('-password');

    logger.info(`User profile updated: ${user.email}`);

    res.json({
      success: true,
      message: 'Profile updated successfully',
      message_hi: 'प्रोफ़ाइल सफलतापूर्वक अपडेट किया गया',
      user
    });
  } catch (error) {
    logger.error('Profile update error:', error);
    res.status(500).json({
      error: 'Server error updating profile',
      message_hi: 'प्रोफ़ाइल अपडेट करने में सर्वर त्रुटि'
    });
  }
});

// Change password
router.put('/change-password', [
  auth,
  body('currentPassword').notEmpty().withMessage('Current password is required'),
  body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        message_hi: 'सत्यापन असफल',
        details: errors.array()
      });
    }

    const { currentPassword, newPassword } = req.body;

    // Verify current password
    const user = await User.findById(req.user._id);
    const isValidPassword = await user.comparePassword(currentPassword);
    
    if (!isValidPassword) {
      return res.status(400).json({
        error: 'Current password is incorrect',
        message_hi: 'वर्तमान पासवर्ड गलत है'
      });
    }

    // Update password
    user.password = newPassword;
    await user.save();

    logger.info(`Password changed for user: ${user.email}`);

    res.json({
      success: true,
      message: 'Password changed successfully',
      message_hi: 'पासवर्ड सफलतापूर्वक बदला गया'
    });
  } catch (error) {
    logger.error('Password change error:', error);
    res.status(500).json({
      error: 'Server error changing password',
      message_hi: 'पासवर्ड बदलने में सर्वर त्रुटि'
    });
  }
});

// Logout (invalidate token - in production, use token blacklist)
router.post('/logout', auth, (req, res) => {
  // In a more sophisticated implementation, you'd maintain a token blacklist in Redis
  logger.info(`User logged out: ${req.user.email}`);
  
  res.json({
    success: true,
    message: 'Logout successful',
    message_hi: 'लॉगआउट सफल'
  });
});

module.exports = router;