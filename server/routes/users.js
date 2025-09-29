const express = require('express');
const { auth, adminAuth } = require('../middleware/auth');
const User = require('../models/User');
const logger = require('../utils/logger');

const router = express.Router();

// Get all users (admin only)
router.get('/', adminAuth, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    let filter = {};
    if (req.query.search) {
      filter.$or = [
        { firstName: { $regex: req.query.search, $options: 'i' } },
        { lastName: { $regex: req.query.search, $options: 'i' } },
        { email: { $regex: req.query.search, $options: 'i' } },
        { employeeId: { $regex: req.query.search, $options: 'i' } }
      ];
    }

    if (req.query.department) {
      filter.department = req.query.department;
    }

    if (req.query.role) {
      filter.role = req.query.role;
    }

    const users = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await User.countDocuments(filter);

    res.json({
      success: true,
      users,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalUsers: total
      }
    });

  } catch (error) {
    logger.error('Users fetch error:', error);
    res.status(500).json({
      error: 'Server error fetching users',
      message_hi: 'उपयोगकर्ता प्राप्त करने में सर्वर त्रुटि'
    });
  }
});

// Get user by ID
router.get('/:id', auth, async (req, res) => {
  try {
    // Users can only view their own profile unless they're admin
    if (req.params.id !== req.user._id.toString() && !['admin', 'manager'].includes(req.user.role)) {
      return res.status(403).json({
        error: 'Access denied',
        message_hi: 'पहुंच अस्वीकृत'
      });
    }

    const user = await User.findById(req.params.id)
      .select('-password')
      .populate('teamAssignments.teamId', 'name');

    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        message_hi: 'उपयोगकर्ता नहीं मिला'
      });
    }

    res.json({
      success: true,
      user
    });

  } catch (error) {
    logger.error('User fetch error:', error);
    res.status(500).json({
      error: 'Server error fetching user',
      message_hi: 'उपयोगकर्ता प्राप्त करने में सर्वर त्रुटि'
    });
  }
});

// Update user (admin only)
router.put('/:id', adminAuth, async (req, res) => {
  try {
    const updates = req.body;
    delete updates.password; // Don't allow password update through this endpoint

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        message_hi: 'उपयोगकर्ता नहीं मिला'
      });
    }

    logger.info(`User updated: ${user.email} by ${req.user.email}`);

    res.json({
      success: true,
      message: 'User updated successfully',
      message_hi: 'उपयोगकर्ता सफलतापूर्वक अपडेट किया गया',
      user
    });

  } catch (error) {
    logger.error('User update error:', error);
    res.status(500).json({
      error: 'Server error updating user',
      message_hi: 'उपयोगकर्ता अपडेट करने में सर्वर त्रुटि'
    });
  }
});

// Deactivate user
router.patch('/:id/deactivate', adminAuth, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        message_hi: 'उपयोगकर्ता नहीं मिला'
      });
    }

    logger.info(`User deactivated: ${user.email} by ${req.user.email}`);

    res.json({
      success: true,
      message: 'User deactivated successfully',
      message_hi: 'उपयोगकर्ता सफलतापूर्वक निष्क्रिय किया गया',
      user
    });

  } catch (error) {
    logger.error('User deactivation error:', error);
    res.status(500).json({
      error: 'Server error deactivating user',
      message_hi: 'उपयोगकर्ता निष्क्रिय करने में सर्वर त्रुटि'
    });
  }
});

// Activate user
router.patch('/:id/activate', adminAuth, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: true },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        message_hi: 'उपयोगकर्ता नहीं मिला'
      });
    }

    logger.info(`User activated: ${user.email} by ${req.user.email}`);

    res.json({
      success: true,
      message: 'User activated successfully',
      message_hi: 'उपयोगकर्ता सफलतापूर्वक सक्रिय किया गया',
      user
    });

  } catch (error) {
    logger.error('User activation error:', error);
    res.status(500).json({
      error: 'Server error activating user',
      message_hi: 'उपयोगकर्ता सक्रिय करने में सर्वर त्रुटि'
    });
  }
});

module.exports = router;