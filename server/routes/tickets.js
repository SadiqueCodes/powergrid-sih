const express = require('express');
const { body, validationResult, query } = require('express-validator');
const multer = require('multer');
const path = require('path');
const Ticket = require('../models/Ticket');
const User = require('../models/User');
const Team = require('../models/Team');
const { auth, technicianAuth } = require('../middleware/auth');
const { aiService } = require('../services/aiService');
const logger = require('../utils/logger');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 10 * 1024 * 1024 // 10MB
  },
  fileFilter: function (req, file, cb) {
    const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx|txt|zip|rar/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Invalid file type'));
    }
  }
});

// Create new ticket
router.post('/', [
  auth,
  upload.array('attachments', 5),
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('category').optional().isIn([
    'hardware', 'software', 'network', 'access_control', 'email',
    'vpn', 'password_reset', 'account_unlock', 'application_support',
    'printer', 'phone', 'other'
  ])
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

    const { title, description, category, subcategory, priority, language } = req.body;

    // Use AI to analyze and classify the ticket if category not provided
    const aiClassification = aiService.classifyTicket(`${title} ${description}`, language);

    const ticket = new Ticket({
      title,
      description,
      category: category || aiClassification?.category || 'other',
      subcategory,
      priority: priority || aiClassification?.suggestedPriority || 'medium',
      createdBy: req.user._id,
      source: req.body.source || 'web',
      language: language || req.user.preferredLanguage || 'hindi',
      aiClassification
    });

    // Handle file attachments
    if (req.files && req.files.length > 0) {
      ticket.attachments = req.files.map(file => ({
        filename: file.filename,
        originalName: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
        path: file.path
      }));
    }

    await ticket.save();

    // Auto-assign ticket
    const assignment = await aiService.suggestAssignment(ticket);
    if (assignment && assignment.team) {
      ticket.assignedTeam = assignment.team._id;
      await ticket.save();
      
      // Notify team members via socket
      const io = req.app.get('socketio');
      io.to(`team_${assignment.team._id}`).emit('new_ticket', {
        ticket: ticket,
        message: 'New ticket assigned to your team',
        message_hi: 'आपकी टीम को नया टिकट सौंपा गया'
      });
    }

    await ticket.populate([
      { path: 'createdBy', select: 'firstName lastName employeeId email' },
      { path: 'assignedTeam', select: 'name' }
    ]);

    logger.info(`New ticket created: ${ticket.ticketId} by ${req.user.email}`);

    res.status(201).json({
      success: true,
      message: 'Ticket created successfully',
      message_hi: 'टिकट सफलतापूर्वक बनाया गया',
      ticket
    });

  } catch (error) {
    logger.error('Ticket creation error:', error);
    res.status(500).json({
      error: 'Server error creating ticket',
      message_hi: 'टिकट बनाने में सर्वर त्रुटि'
    });
  }
});

// Get tickets (with filtering and pagination)
router.get('/', [
  auth,
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('status').optional().isIn(['open', 'in_progress', 'resolved', 'closed', 'pending', 'cancelled']),
  query('priority').optional().isIn(['low', 'medium', 'high', 'critical']),
  query('category').optional().isString()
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

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Build filter based on user role
    let filter = {};
    
    // Regular employees can only see their own tickets
    if (req.user.role === 'employee') {
      filter.createdBy = req.user._id;
    }
    
    // Technicians can see tickets assigned to their teams
    if (req.user.role === 'technician') {
      const userTeams = req.user.teamAssignments.map(ta => ta.teamId);
      filter.$or = [
        { createdBy: req.user._id },
        { assignedTo: req.user._id },
        { assignedTeam: { $in: userTeams } }
      ];
    }

    // Add query filters
    if (req.query.status) filter.status = req.query.status;
    if (req.query.priority) filter.priority = req.query.priority;
    if (req.query.category) filter.category = req.query.category;
    if (req.query.search) {
      filter.$or = [
        { title: { $regex: req.query.search, $options: 'i' } },
        { description: { $regex: req.query.search, $options: 'i' } },
        { ticketId: { $regex: req.query.search, $options: 'i' } }
      ];
    }

    const tickets = await Ticket.find(filter)
      .populate('createdBy', 'firstName lastName employeeId department')
      .populate('assignedTo', 'firstName lastName')
      .populate('assignedTeam', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Ticket.countDocuments(filter);

    res.json({
      success: true,
      tickets,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalTickets: total,
        hasMore: skip + tickets.length < total
      }
    });

  } catch (error) {
    logger.error('Tickets fetch error:', error);
    res.status(500).json({
      error: 'Server error fetching tickets',
      message_hi: 'टिकट प्राप्त करने में सर्वर त्रुटि'
    });
  }
});

// Get single ticket by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id)
      .populate('createdBy', 'firstName lastName employeeId department email phone')
      .populate('assignedTo', 'firstName lastName employeeId')
      .populate('assignedTeam', 'name members')
      .populate('comments.author', 'firstName lastName')
      .populate('resolution.resolvedBy', 'firstName lastName');

    if (!ticket) {
      return res.status(404).json({
        error: 'Ticket not found',
        message_hi: 'टिकट नहीं मिला'
      });
    }

    // Check permissions
    const canView = req.user.role === 'admin' || 
                   req.user.role === 'manager' ||
                   ticket.createdBy._id.equals(req.user._id) ||
                   (ticket.assignedTo && ticket.assignedTo._id.equals(req.user._id)) ||
                   (ticket.assignedTeam && req.user.teamAssignments.some(ta => 
                     ta.teamId.equals(ticket.assignedTeam._id)));

    if (!canView) {
      return res.status(403).json({
        error: 'Access denied',
        message_hi: 'पहुंच अस्वीकृत'
      });
    }

    // Suggest knowledge articles
    const suggestedArticles = await aiService.suggestKnowledgeArticles(
      `${ticket.title} ${ticket.description}`, 3
    );

    res.json({
      success: true,
      ticket,
      suggestedArticles
    });

  } catch (error) {
    logger.error('Ticket fetch error:', error);
    res.status(500).json({
      error: 'Server error fetching ticket',
      message_hi: 'टिकट प्राप्त करने में सर्वर त्रुटि'
    });
  }
});

// Update ticket
router.put('/:id', [
  technicianAuth,
  body('status').optional().isIn(['open', 'in_progress', 'resolved', 'closed', 'pending', 'cancelled']),
  body('priority').optional().isIn(['low', 'medium', 'high', 'critical']),
  body('assignedTo').optional().isMongoId()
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

    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) {
      return res.status(404).json({
        error: 'Ticket not found',
        message_hi: 'टिकट नहीं मिला'
      });
    }

    const updates = req.body;
    const oldStatus = ticket.status;

    // Update ticket fields
    Object.keys(updates).forEach(key => {
      if (updates[key] !== undefined) {
        ticket[key] = updates[key];
      }
    });

    // If status changed to resolved, set resolution details
    if (updates.status === 'resolved' && oldStatus !== 'resolved') {
      ticket.resolution.resolvedBy = req.user._id;
      ticket.resolution.resolvedAt = new Date();
    }

    await ticket.save();

    await ticket.populate([
      { path: 'createdBy', select: 'firstName lastName employeeId email' },
      { path: 'assignedTo', select: 'firstName lastName' },
      { path: 'assignedTeam', select: 'name' }
    ]);

    // Notify ticket creator
    const io = req.app.get('socketio');
    io.to(`user_${ticket.createdBy._id}`).emit('ticket_updated', {
      ticket,
      message: `Ticket ${ticket.ticketId} has been updated`,
      message_hi: `टिकट ${ticket.ticketId} को अपडेट किया गया है`
    });

    logger.info(`Ticket updated: ${ticket.ticketId} by ${req.user.email}`);

    res.json({
      success: true,
      message: 'Ticket updated successfully',
      message_hi: 'टिकट सफलतापूर्वक अपडेट किया गया',
      ticket
    });

  } catch (error) {
    logger.error('Ticket update error:', error);
    res.status(500).json({
      error: 'Server error updating ticket',
      message_hi: 'टिकट अपडेट करने में सर्वर त्रुटि'
    });
  }
});

// Add comment to ticket
router.post('/:id/comments', [
  auth,
  body('content').notEmpty().withMessage('Comment content is required')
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

    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) {
      return res.status(404).json({
        error: 'Ticket not found',
        message_hi: 'टिकट नहीं मिला'
      });
    }

    // Check permissions to comment
    const canComment = req.user.role === 'admin' || 
                      req.user.role === 'manager' ||
                      ticket.createdBy.equals(req.user._id) ||
                      (ticket.assignedTo && ticket.assignedTo.equals(req.user._id)) ||
                      ['technician'].includes(req.user.role);

    if (!canComment) {
      return res.status(403).json({
        error: 'Access denied',
        message_hi: 'पहुंच अस्वीकृत'
      });
    }

    ticket.comments.push({
      author: req.user._id,
      content: req.body.content,
      isInternal: req.body.isInternal || false
    });

    await ticket.save();
    
    await ticket.populate('comments.author', 'firstName lastName');

    // Notify relevant users
    const io = req.app.get('socketio');
    io.to(`ticket_${ticket._id}`).emit('new_comment', {
      ticketId: ticket.ticketId,
      comment: ticket.comments[ticket.comments.length - 1],
      message: 'New comment added to ticket',
      message_hi: 'टिकट में नई टिप्पणी जोड़ी गई'
    });

    logger.info(`Comment added to ticket: ${ticket.ticketId} by ${req.user.email}`);

    res.json({
      success: true,
      message: 'Comment added successfully',
      message_hi: 'टिप्पणी सफलतापूर्वक जोड़ी गई',
      comment: ticket.comments[ticket.comments.length - 1]
    });

  } catch (error) {
    logger.error('Comment addition error:', error);
    res.status(500).json({
      error: 'Server error adding comment',
      message_hi: 'टिप्पणी जोड़ने में सर्वर त्रुटि'
    });
  }
});

// Rate ticket resolution
router.post('/:id/rate', [
  auth,
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('feedback').optional().isString()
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

    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) {
      return res.status(404).json({
        error: 'Ticket not found',
        message_hi: 'टिकट नहीं मिला'
      });
    }

    // Only ticket creator can rate
    if (!ticket.createdBy.equals(req.user._id)) {
      return res.status(403).json({
        error: 'Only ticket creator can rate',
        message_hi: 'केवल टिकट निर्माता ही रेटिंग दे सकता है'
      });
    }

    // Ticket must be resolved or closed
    if (!['resolved', 'closed'].includes(ticket.status)) {
      return res.status(400).json({
        error: 'Can only rate resolved or closed tickets',
        message_hi: 'केवल हल या बंद टिकट को रेट कर सकते हैं'
      });
    }

    ticket.resolution.satisfactionRating = req.body.rating;
    if (req.body.feedback) {
      ticket.resolution.feedback = req.body.feedback;
    }

    await ticket.save();

    logger.info(`Ticket rated: ${ticket.ticketId} - Rating: ${req.body.rating}`);

    res.json({
      success: true,
      message: 'Rating submitted successfully',
      message_hi: 'रेटिंग सफलतापूर्वक सबमिट की गई'
    });

  } catch (error) {
    logger.error('Ticket rating error:', error);
    res.status(500).json({
      error: 'Server error submitting rating',
      message_hi: 'रेटिंग सबमिट करने में सर्वर त्रुटि'
    });
  }
});

// Get ticket statistics
router.get('/stats/summary', auth, async (req, res) => {
  try {
    let matchStage = {};
    
    // Filter based on user role
    if (req.user.role === 'employee') {
      matchStage.createdBy = req.user._id;
    } else if (req.user.role === 'technician') {
      const userTeams = req.user.teamAssignments.map(ta => ta.teamId);
      matchStage.$or = [
        { createdBy: req.user._id },
        { assignedTo: req.user._id },
        { assignedTeam: { $in: userTeams } }
      ];
    }

    const stats = await Ticket.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          open: { $sum: { $cond: [{ $eq: ['$status', 'open'] }, 1, 0] } },
          inProgress: { $sum: { $cond: [{ $eq: ['$status', 'in_progress'] }, 1, 0] } },
          resolved: { $sum: { $cond: [{ $eq: ['$status', 'resolved'] }, 1, 0] } },
          closed: { $sum: { $cond: [{ $eq: ['$status', 'closed'] }, 1, 0] } },
          high: { $sum: { $cond: [{ $eq: ['$priority', 'high'] }, 1, 0] } },
          critical: { $sum: { $cond: [{ $eq: ['$priority', 'critical'] }, 1, 0] } }
        }
      }
    ]);

    const result = stats[0] || {
      total: 0, open: 0, inProgress: 0, resolved: 0, closed: 0, high: 0, critical: 0
    };

    res.json({
      success: true,
      stats: result
    });

  } catch (error) {
    logger.error('Stats fetch error:', error);
    res.status(500).json({
      error: 'Server error fetching statistics',
      message_hi: 'आंकड़े प्राप्त करने में सर्वर त्रुटि'
    });
  }
});

module.exports = router;