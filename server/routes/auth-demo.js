const express = require('express');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const logger = require('../utils/logger');

const router = express.Router();

// Demo users for immediate testing
const demoUsers = [
  {
    id: '1',
    employeeId: 'ADMIN001',
    email: 'admin@powergrid.in',
    password: 'admin123',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
    department: 'IT Department',
    designation: 'System Administrator',
    phone: '+91-9999999999',
    location: 'Delhi',
    preferredLanguage: 'hindi',
    isActive: true
  },
  {
    id: '2',
    employeeId: 'EMP001',
    email: 'employee@powergrid.in',
    password: 'password123',
    firstName: 'राजेश',
    lastName: 'कुमार',
    role: 'employee',
    department: 'Operations',
    designation: 'Senior Engineer',
    phone: '+91-9876543210',
    location: 'Mumbai',
    preferredLanguage: 'hindi',
    isActive: true
  },
  {
    id: '3',
    employeeId: 'TECH001',
    email: 'technician@powergrid.in',
    password: 'tech123',
    firstName: 'अमित',
    lastName: 'सिंह',
    role: 'technician',
    department: 'IT Support',
    designation: 'IT Support Specialist',
    phone: '+91-9876543212',
    location: 'Delhi',
    preferredLanguage: 'english',
    isActive: true
  },
  {
    id: '4',
    employeeId: 'MGR001',
    email: 'manager@powergrid.in',
    password: 'manager123',
    firstName: 'सुनीता',
    lastName: 'पटेल',
    role: 'manager',
    department: 'IT Department',
    designation: 'IT Manager',
    phone: '+91-9876543213',
    location: 'Chennai',
    preferredLanguage: 'hindi',
    isActive: true
  }
];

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

    // Find user in demo data
    const user = demoUsers.find(u => u.email === email && u.password === password);
    
    if (!user) {
      return res.status(400).json({
        error: 'Invalid credentials',
        message_hi: 'अमान्य प्रमाण पत्र'
      });
    }

    if (!user.isActive) {
      return res.status(400).json({
        error: 'Account is deactivated. Contact administrator.',
        message_hi: 'खाता निष्क्रिय है। प्रशासक से संपर्क करें।'
      });
    }

    // Generate token
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || 'demo_secret',
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    logger.info(`Demo user logged in: ${user.email}`);

    // Return user data without password
    const { password: _, ...userWithoutPassword } = user;

    res.json({
      success: true,
      message: 'Login successful',
      message_hi: 'लॉगिन सफल',
      token,
      user: userWithoutPassword,
      session: {
        access_token: token,
        user: userWithoutPassword
      }
    });

  } catch (error) {
    logger.error('Demo login error:', error);
    res.status(500).json({
      error: 'Server error during login',
      message_hi: 'लॉगिन के दौरान सर्वर त्रुटि'
    });
  }
});

// Register new user (demo version)
router.post('/register', [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('firstName').notEmpty().withMessage('First name is required'),
  body('lastName').notEmpty().withMessage('Last name is required'),
  body('employeeId').notEmpty().withMessage('Employee ID is required'),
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
      email, password, firstName, lastName, employeeId,
      department, designation, phone, location, preferredLanguage
    } = req.body;

    // Check if user already exists
    const existingUser = demoUsers.find(u => u.email === email || u.employeeId === employeeId);
    
    if (existingUser) {
      return res.status(400).json({
        error: 'User already exists with this email or employee ID',
        message_hi: 'इस ईमेल या कर्मचारी आईडी के साथ उपयोगकर्ता पहले से मौजूद है'
      });
    }

    // Create new user (in real app, this would be saved to database)
    const newUser = {
      id: String(demoUsers.length + 1),
      employeeId,
      email,
      password, // In real app, this would be hashed
      firstName,
      lastName,
      role: 'employee',
      department,
      designation,
      phone: phone || null,
      location: location || null,
      preferredLanguage: preferredLanguage || 'hindi',
      isActive: true
    };

    // Add to demo users (in memory only)
    demoUsers.push(newUser);

    // Generate token
    const token = jwt.sign(
      { id: newUser.id, email: newUser.email },
      process.env.JWT_SECRET || 'demo_secret',
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    logger.info(`Demo user registered: ${email}`);

    // Return user data without password
    const { password: _, ...userWithoutPassword } = newUser;

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      message_hi: 'उपयोगकर्ता सफलतापूर्वक पंजीकृत',
      token,
      user: userWithoutPassword,
      session: {
        access_token: token,
        user: userWithoutPassword
      }
    });

  } catch (error) {
    logger.error('Demo registration error:', error);
    res.status(500).json({
      error: 'Server error during registration',
      message_hi: 'पंजीकरण के दौरान सर्वर त्रुटि'
    });
  }
});

// Get current user profile
router.get('/profile', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        error: 'No token provided',
        message_hi: 'कोई टोकन प्रदान नहीं किया गया'
      });
    }

    const token = authHeader.split(' ')[1];

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'demo_secret');
      const user = demoUsers.find(u => u.id === decoded.id);
      
      if (!user || !user.isActive) {
        return res.status(401).json({
          error: 'Invalid token or user not active',
          message_hi: 'अमान्य टोकन या उपयोगकर्ता सक्रिय नहीं'
        });
      }

      // Return user without password
      const { password: _, ...userWithoutPassword } = user;

      res.json({
        success: true,
        user: userWithoutPassword
      });

    } catch (jwtError) {
      return res.status(401).json({
        error: 'Invalid token',
        message_hi: 'अमान्य टोकन'
      });
    }

  } catch (error) {
    logger.error('Profile fetch error:', error);
    res.status(500).json({
      error: 'Server error fetching profile',
      message_hi: 'प्रोफ़ाइल प्राप्त करने में सर्वर त्रुटि'
    });
  }
});

// Logout
router.post('/logout', (req, res) => {
  res.json({
    success: true,
    message: 'Logout successful',
    message_hi: 'लॉगआउट सफल'
  });
});

module.exports = router;