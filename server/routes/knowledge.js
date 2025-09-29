const express = require('express');
const { body, query, validationResult } = require('express-validator');
const KnowledgeBase = require('../models/KnowledgeBase');
const { auth, technicianAuth } = require('../middleware/auth');
const logger = require('../utils/logger');

const router = express.Router();

// Get knowledge base articles
router.get('/', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 }),
  query('category').optional().isString(),
  query('language').optional().isIn(['hindi', 'english', 'both']),
  query('search').optional().isString()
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

    let filter = { 
      status: 'published',
      visibility: { $in: ['public', 'internal'] }
    };

    // Add category filter
    if (req.query.category) {
      filter.category = req.query.category;
    }

    // Add language filter
    if (req.query.language && req.query.language !== 'both') {
      filter.language = { $in: [req.query.language, 'both'] };
    }

    // Add search filter
    if (req.query.search) {
      filter.$text = { $search: req.query.search };
    }

    const articles = await KnowledgeBase.find(filter)
      .populate('author', 'firstName lastName')
      .populate('lastUpdatedBy', 'firstName lastName')
      .sort(req.query.search ? { score: { $meta: 'textScore' } } : { 'usage.views': -1, createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await KnowledgeBase.countDocuments(filter);

    res.json({
      success: true,
      articles,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalArticles: total
      }
    });

  } catch (error) {
    logger.error('Knowledge base fetch error:', error);
    res.status(500).json({
      error: 'Server error fetching articles',
      message_hi: 'लेख प्राप्त करने में सर्वर त्रुटि'
    });
  }
});

// Get single article
router.get('/:id', async (req, res) => {
  try {
    const article = await KnowledgeBase.findById(req.params.id)
      .populate('author', 'firstName lastName employeeId')
      .populate('lastUpdatedBy', 'firstName lastName')
      .populate('relatedArticles', 'title category')
      .populate('relatedTickets', 'ticketId title status');

    if (!article) {
      return res.status(404).json({
        error: 'Article not found',
        message_hi: 'लेख नहीं मिला'
      });
    }

    // Check visibility permissions
    if (article.visibility === 'restricted') {
      if (!req.user || !req.user.teamAssignments.some(ta => 
        article.accessGroups.includes(ta.teamId))) {
        return res.status(403).json({
          error: 'Access denied',
          message_hi: 'पहुंच अस्वीकृत'
        });
      }
    }

    // Increment view count
    await article.incrementViews();

    res.json({
      success: true,
      article
    });

  } catch (error) {
    logger.error('Article fetch error:', error);
    res.status(500).json({
      error: 'Server error fetching article',
      message_hi: 'लेख प्राप्त करने में सर्वर त्रुटि'
    });
  }
});

// Create new article
router.post('/', [
  technicianAuth,
  body('title').notEmpty().withMessage('Title is required'),
  body('content').notEmpty().withMessage('Content is required'),
  body('category').isIn([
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

    const article = new KnowledgeBase({
      ...req.body,
      author: req.user._id,
      status: req.user.role === 'admin' ? 'published' : 'draft'
    });

    await article.save();
    await article.populate('author', 'firstName lastName');

    logger.info(`Knowledge article created: ${article.title} by ${req.user.email}`);

    res.status(201).json({
      success: true,
      message: 'Article created successfully',
      message_hi: 'लेख सफलतापूर्वक बनाया गया',
      article
    });

  } catch (error) {
    logger.error('Article creation error:', error);
    res.status(500).json({
      error: 'Server error creating article',
      message_hi: 'लेख बनाने में सर्वर त्रुटि'
    });
  }
});

// Update article
router.put('/:id', technicianAuth, async (req, res) => {
  try {
    const article = await KnowledgeBase.findById(req.params.id);
    
    if (!article) {
      return res.status(404).json({
        error: 'Article not found',
        message_hi: 'लेख नहीं मिला'
      });
    }

    // Check permissions
    const canEdit = req.user.role === 'admin' || 
                   req.user.role === 'manager' ||
                   article.author.equals(req.user._id);

    if (!canEdit) {
      return res.status(403).json({
        error: 'Access denied',
        message_hi: 'पहुंच अस्वीकृत'
      });
    }

    const updates = req.body;
    updates.lastUpdatedBy = req.user._id;

    const updatedArticle = await KnowledgeBase.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).populate('author', 'firstName lastName')
     .populate('lastUpdatedBy', 'firstName lastName');

    logger.info(`Knowledge article updated: ${updatedArticle.title} by ${req.user.email}`);

    res.json({
      success: true,
      message: 'Article updated successfully',
      message_hi: 'लेख सफलतापूर्वक अपडेट किया गया',
      article: updatedArticle
    });

  } catch (error) {
    logger.error('Article update error:', error);
    res.status(500).json({
      error: 'Server error updating article',
      message_hi: 'लेख अपडेट करने में सर्वर त्रुटि'
    });
  }
});

// Rate article helpfulness
router.post('/:id/rate', [
  body('helpful').isBoolean().withMessage('Helpful rating is required')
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

    const article = await KnowledgeBase.findById(req.params.id);
    
    if (!article) {
      return res.status(404).json({
        error: 'Article not found',
        message_hi: 'लेख नहीं मिला'
      });
    }

    if (req.body.helpful) {
      article.usage.helpful += 1;
    } else {
      article.usage.notHelpful += 1;
    }

    await article.save();

    res.json({
      success: true,
      message: 'Rating submitted successfully',
      message_hi: 'रेटिंग सफलतापूर्वक सबमिट की गई'
    });

  } catch (error) {
    logger.error('Article rating error:', error);
    res.status(500).json({
      error: 'Server error submitting rating',
      message_hi: 'रेटिंग सबमिट करने में सर्वर त्रुटि'
    });
  }
});

// Search articles
router.get('/search/query', [
  query('q').notEmpty().withMessage('Search query is required'),
  query('category').optional().isString(),
  query('language').optional().isIn(['hindi', 'english'])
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

    let filter = {
      $text: { $search: req.query.q },
      status: 'published',
      visibility: { $in: ['public', 'internal'] }
    };

    if (req.query.category) {
      filter.category = req.query.category;
    }

    if (req.query.language) {
      filter.language = { $in: [req.query.language, 'both'] };
    }

    const articles = await KnowledgeBase.find(filter)
      .populate('author', 'firstName lastName')
      .sort({ score: { $meta: 'textScore' } })
      .limit(10);

    res.json({
      success: true,
      results: articles,
      query: req.query.q
    });

  } catch (error) {
    logger.error('Article search error:', error);
    res.status(500).json({
      error: 'Server error searching articles',
      message_hi: 'लेख खोजने में सर्वर त्रुटि'
    });
  }
});

module.exports = router;