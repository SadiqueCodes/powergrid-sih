const express = require('express');
const { body, validationResult } = require('express-validator');
const { supabase, supabaseAdmin } = require('../config/supabase');
const logger = require('../utils/logger');

const router = express.Router();

// Register new user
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

    // Create user in Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          firstName,
          lastName,
          employeeId,
          department,
          designation,
          preferredLanguage: preferredLanguage || 'hindi'
        }
      }
    });

    if (authError) {
      logger.error('Supabase auth error:', authError);
      return res.status(400).json({
        error: authError.message,
        message_hi: 'पंजीकरण में त्रुटि'
      });
    }

    // Create user profile in database
    const { error: profileError } = await supabaseAdmin
      .from('user_profiles')
      .insert({
        id: authData.user.id,
        employee_id: employeeId,
        first_name: firstName,
        last_name: lastName,
        email: email,
        department: department,
        designation: designation,
        phone: phone || null,
        location: location || null,
        preferred_language: preferredLanguage || 'hindi',
        role: 'employee',
        is_active: true,
        created_at: new Date().toISOString()
      });

    if (profileError) {
      logger.error('Profile creation error:', profileError);
      // Clean up auth user if profile creation fails
      await supabaseAdmin.auth.admin.deleteUser(authData.user.id);
      return res.status(500).json({
        error: 'Profile creation failed',
        message_hi: 'प्रोफ़ाइल बनाने में त्रुटि'
      });
    }

    logger.info(`New user registered: ${email}`);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      message_hi: 'उपयोगकर्ता सफलतापूर्वक पंजीकृत',
      user: {
        id: authData.user.id,
        email: authData.user.email,
        firstName,
        lastName,
        employeeId,
        role: 'employee'
      },
      session: authData.session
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

    // Sign in with Supabase
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (authError) {
      logger.error('Login error:', authError);
      return res.status(400).json({
        error: 'Invalid credentials',
        message_hi: 'अमान्य प्रमाण पत्र'
      });
    }

    // Get user profile
    const { data: profile, error: profileError } = await supabaseAdmin
      .from('user_profiles')
      .select('*')
      .eq('id', authData.user.id)
      .single();

    if (profileError || !profile) {
      logger.error('Profile fetch error:', profileError);
      return res.status(400).json({
        error: 'User profile not found',
        message_hi: 'उपयोगकर्ता प्रोफ़ाइल नहीं मिला'
      });
    }

    if (!profile.is_active) {
      return res.status(400).json({
        error: 'Account is deactivated. Contact administrator.',
        message_hi: 'खाता निष्क्रिय है। प्रशासक से संपर्क करें।'
      });
    }

    // Update last login
    await supabaseAdmin
      .from('user_profiles')
      .update({ last_login: new Date().toISOString() })
      .eq('id', authData.user.id);

    logger.info(`User logged in: ${email}`);

    res.json({
      success: true,
      message: 'Login successful',
      message_hi: 'लॉगिन सफल',
      user: {
        id: profile.id,
        employeeId: profile.employee_id,
        email: profile.email,
        firstName: profile.first_name,
        lastName: profile.last_name,
        role: profile.role,
        department: profile.department,
        designation: profile.designation,
        preferredLanguage: profile.preferred_language,
        lastLogin: profile.last_login
      },
      session: authData.session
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

    // Verify token with Supabase
    const { data: { user }, error: userError } = await supabase.auth.getUser(token);

    if (userError || !user) {
      return res.status(401).json({
        error: 'Invalid token',
        message_hi: 'अमान्य टोकन'
      });
    }

    // Get user profile
    const { data: profile, error: profileError } = await supabaseAdmin
      .from('user_profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (profileError || !profile) {
      return res.status(404).json({
        error: 'User profile not found',
        message_hi: 'उपयोगकर्ता प्रोफ़ाइल नहीं मिला'
      });
    }

    res.json({
      success: true,
      user: {
        id: profile.id,
        employeeId: profile.employee_id,
        email: profile.email,
        firstName: profile.first_name,
        lastName: profile.last_name,
        role: profile.role,
        department: profile.department,
        designation: profile.designation,
        phone: profile.phone,
        location: profile.location,
        preferredLanguage: profile.preferred_language,
        isActive: profile.is_active,
        lastLogin: profile.last_login
      }
    });

  } catch (error) {
    logger.error('Profile fetch error:', error);
    res.status(500).json({
      error: 'Server error fetching profile',
      message_hi: 'प्रोफ़ाइल प्राप्त करने में सर्वर त्रुटि'
    });
  }
});

// Logout
router.post('/logout', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      await supabase.auth.signOut(token);
    }

    res.json({
      success: true,
      message: 'Logout successful',
      message_hi: 'लॉगआउट सफल'
    });

  } catch (error) {
    logger.error('Logout error:', error);
    res.status(500).json({
      error: 'Server error during logout',
      message_hi: 'लॉगआउट के दौरान सर्वर त्रुटि'
    });
  }
});

module.exports = router;