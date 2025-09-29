const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({
        error: 'Access denied. No token provided.',
        message_hi: 'पहुंच अस्वीकृत। कोई टोकन प्रदान नहीं किया गया।'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');
    
    if (!user || !user.isActive) {
      return res.status(401).json({
        error: 'Invalid token or user not active.',
        message_hi: 'अमान्य टोकन या उपयोगकर्ता सक्रिय नहीं।'
      });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({
      error: 'Invalid token.',
      message_hi: 'अमान्य टोकन।'
    });
  }
};

const adminAuth = async (req, res, next) => {
  try {
    await auth(req, res, () => {
      if (req.user && ['admin', 'manager'].includes(req.user.role)) {
        next();
      } else {
        res.status(403).json({
          error: 'Access denied. Admin privileges required.',
          message_hi: 'पहुंच अस्वीकृत। प्रशासक विशेषाधिकार आवश्यक।'
        });
      }
    });
  } catch (error) {
    res.status(500).json({
      error: 'Server error in admin authentication.',
      message_hi: 'प्रशासक प्रमाणीकरण में सर्वर त्रुटि।'
    });
  }
};

const technicianAuth = async (req, res, next) => {
  try {
    await auth(req, res, () => {
      if (req.user && ['admin', 'manager', 'technician'].includes(req.user.role)) {
        next();
      } else {
        res.status(403).json({
          error: 'Access denied. Technician privileges required.',
          message_hi: 'पहुंच अस्वीकृत। तकनीशियन विशेषाधिकार आवश्यक।'
        });
      }
    });
  } catch (error) {
    res.status(500).json({
      error: 'Server error in technician authentication.',
      message_hi: 'तकनीशियन प्रमाणीकरण में सर्वर त्रुटि।'
    });
  }
};

module.exports = {
  auth,
  adminAuth,
  technicianAuth
};