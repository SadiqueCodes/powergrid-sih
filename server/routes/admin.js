const express = require('express');
const { adminAuth } = require('../middleware/auth');
const Ticket = require('../models/Ticket');
const User = require('../models/User');
const Team = require('../models/Team');
const KnowledgeBase = require('../models/KnowledgeBase');
const logger = require('../utils/logger');

const router = express.Router();

// Dashboard statistics
router.get('/dashboard/stats', adminAuth, async (req, res) => {
  try {
    const [
      ticketStats,
      userStats,
      recentTickets,
      topCategories,
      teamPerformance
    ] = await Promise.all([
      // Ticket statistics
      Ticket.aggregate([
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            open: { $sum: { $cond: [{ $eq: ['$status', 'open'] }, 1, 0] } },
            inProgress: { $sum: { $cond: [{ $eq: ['$status', 'in_progress'] }, 1, 0] } },
            resolved: { $sum: { $cond: [{ $eq: ['$status', 'resolved'] }, 1, 0] } },
            closed: { $sum: { $cond: [{ $eq: ['$status', 'closed'] }, 1, 0] } },
            high: { $sum: { $cond: [{ $eq: ['$priority', 'high'] }, 1, 0] } },
            critical: { $sum: { $cond: [{ $eq: ['$priority', 'critical'] }, 1, 0] } },
            avgResolutionTime: { $avg: '$resolution.resolutionTime' }
          }
        }
      ]),

      // User statistics
      User.aggregate([
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            active: { $sum: { $cond: ['$isActive', 1, 0] } },
            employees: { $sum: { $cond: [{ $eq: ['$role', 'employee'] }, 1, 0] } },
            technicians: { $sum: { $cond: [{ $eq: ['$role', 'technician'] }, 1, 0] } },
            admins: { $sum: { $cond: [{ $eq: ['$role', 'admin'] }, 1, 0] } }
          }
        }
      ]),

      // Recent tickets (last 10)
      Ticket.find()
        .populate('createdBy', 'firstName lastName employeeId')
        .populate('assignedTo', 'firstName lastName')
        .sort({ createdAt: -1 })
        .limit(10),

      // Top categories
      Ticket.aggregate([
        {
          $group: {
            _id: '$category',
            count: { $sum: 1 },
            avgResolutionTime: { $avg: '$resolution.resolutionTime' }
          }
        },
        { $sort: { count: -1 } },
        { $limit: 5 }
      ]),

      // Team performance
      Team.aggregate([
        {
          $lookup: {
            from: 'tickets',
            localField: '_id',
            foreignField: 'assignedTeam',
            as: 'tickets'
          }
        },
        {
          $project: {
            name: 1,
            totalTickets: { $size: '$tickets' },
            resolvedTickets: {
              $size: {
                $filter: {
                  input: '$tickets',
                  cond: { $eq: ['$$this.status', 'resolved'] }
                }
              }
            }
          }
        },
        {
          $addFields: {
            resolutionRate: {
              $cond: {
                if: { $eq: ['$totalTickets', 0] },
                then: 0,
                else: { $divide: ['$resolvedTickets', '$totalTickets'] }
              }
            }
          }
        }
      ])
    ]);

    res.json({
      success: true,
      stats: {
        tickets: ticketStats[0] || { total: 0, open: 0, inProgress: 0, resolved: 0, closed: 0, high: 0, critical: 0 },
        users: userStats[0] || { total: 0, active: 0, employees: 0, technicians: 0, admins: 0 },
        recentTickets,
        topCategories,
        teamPerformance
      }
    });

  } catch (error) {
    logger.error('Dashboard stats error:', error);
    res.status(500).json({
      error: 'Server error fetching dashboard statistics',
      message_hi: 'डैशबोर्ड आंकड़े प्राप्त करने में सर्वर त्रुटि'
    });
  }
});

// Ticket analytics
router.get('/analytics/tickets', adminAuth, async (req, res) => {
  try {
    const { period = '30d', category, team } = req.query;
    
    // Calculate date range
    const now = new Date();
    let startDate;
    switch (period) {
      case '7d':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case '30d':
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case '90d':
        startDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        break;
      default:
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    }

    let matchStage = {
      createdAt: { $gte: startDate }
    };

    if (category) matchStage.category = category;
    if (team) matchStage.assignedTeam = team;

    const [
      ticketTrends,
      categoryDistribution,
      priorityDistribution,
      statusDistribution,
      averageResolutionTime
    ] = await Promise.all([
      // Ticket creation trends
      Ticket.aggregate([
        { $match: matchStage },
        {
          $group: {
            _id: {
              year: { $year: '$createdAt' },
              month: { $month: '$createdAt' },
              day: { $dayOfMonth: '$createdAt' }
            },
            count: { $sum: 1 }
          }
        },
        { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } }
      ]),

      // Category distribution
      Ticket.aggregate([
        { $match: matchStage },
        {
          $group: {
            _id: '$category',
            count: { $sum: 1 }
          }
        },
        { $sort: { count: -1 } }
      ]),

      // Priority distribution
      Ticket.aggregate([
        { $match: matchStage },
        {
          $group: {
            _id: '$priority',
            count: { $sum: 1 }
          }
        }
      ]),

      // Status distribution
      Ticket.aggregate([
        { $match: matchStage },
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 }
          }
        }
      ]),

      // Average resolution time by category
      Ticket.aggregate([
        { 
          $match: { 
            ...matchStage,
            'resolution.resolutionTime': { $exists: true }
          }
        },
        {
          $group: {
            _id: '$category',
            avgResolutionTime: { $avg: '$resolution.resolutionTime' },
            count: { $sum: 1 }
          }
        }
      ])
    ]);

    res.json({
      success: true,
      analytics: {
        period,
        ticketTrends,
        categoryDistribution,
        priorityDistribution,
        statusDistribution,
        averageResolutionTime
      }
    });

  } catch (error) {
    logger.error('Ticket analytics error:', error);
    res.status(500).json({
      error: 'Server error fetching ticket analytics',
      message_hi: 'टिकट विश्लेषण प्राप्त करने में सर्वर त्रुटि'
    });
  }
});

// User management
router.get('/users/manage', adminAuth, async (req, res) => {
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

    if (req.query.department) filter.department = req.query.department;
    if (req.query.role) filter.role = req.query.role;
    if (req.query.status) {
      filter.isActive = req.query.status === 'active';
    }

    const users = await User.find(filter)
      .select('-password')
      .populate('teamAssignments.teamId', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await User.countDocuments(filter);

    const departments = await User.distinct('department');

    res.json({
      success: true,
      users,
      departments,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalUsers: total
      }
    });

  } catch (error) {
    logger.error('User management error:', error);
    res.status(500).json({
      error: 'Server error fetching user management data',
      message_hi: 'उपयोगकर्ता प्रबंधन डेटा प्राप्त करने में सर्वर त्रुटि'
    });
  }
});

// Team management
router.get('/teams', adminAuth, async (req, res) => {
  try {
    const teams = await Team.find()
      .populate('lead', 'firstName lastName employeeId')
      .populate('members.user', 'firstName lastName employeeId')
      .sort({ name: 1 });

    res.json({
      success: true,
      teams
    });

  } catch (error) {
    logger.error('Team management error:', error);
    res.status(500).json({
      error: 'Server error fetching teams',
      message_hi: 'टीम प्राप्त करने में सर्वर त्रुटि'
    });
  }
});

// System settings
router.get('/settings', adminAuth, async (req, res) => {
  try {
    // Return current system settings
    const settings = {
      notifications: {
        emailEnabled: true,
        smsEnabled: false,
        pushEnabled: true
      },
      sla: {
        responseTime: {
          low: 24, // hours
          medium: 8,
          high: 4,
          critical: 1
        },
        resolutionTime: {
          low: 72, // hours
          medium: 24,
          high: 8,
          critical: 4
        }
      },
      integrations: {
        glpi: {
          enabled: false,
          lastSync: null
        },
        solman: {
          enabled: false,
          lastSync: null
        },
        email: {
          enabled: true,
          lastCheck: new Date()
        }
      },
      aiFeatures: {
        autoClassification: true,
        autoAssignment: true,
        chatbot: true
      }
    };

    res.json({
      success: true,
      settings
    });

  } catch (error) {
    logger.error('Settings fetch error:', error);
    res.status(500).json({
      error: 'Server error fetching settings',
      message_hi: 'सेटिंग्स प्राप्त करने में सर्वर त्रुटि'
    });
  }
});

// Export data
router.get('/export/tickets', adminAuth, async (req, res) => {
  try {
    const { format = 'json', startDate, endDate, status, category } = req.query;

    let filter = {};
    if (startDate) filter.createdAt = { $gte: new Date(startDate) };
    if (endDate) filter.createdAt = { ...filter.createdAt, $lte: new Date(endDate) };
    if (status) filter.status = status;
    if (category) filter.category = category;

    const tickets = await Ticket.find(filter)
      .populate('createdBy', 'firstName lastName employeeId department')
      .populate('assignedTo', 'firstName lastName employeeId')
      .populate('assignedTeam', 'name')
      .sort({ createdAt: -1 })
      .lean();

    if (format === 'csv') {
      // Convert to CSV format
      const csv = [
        'Ticket ID,Title,Category,Priority,Status,Created By,Assigned To,Team,Created Date,Resolved Date',
        ...tickets.map(ticket => [
          ticket.ticketId,
          `"${ticket.title}"`,
          ticket.category,
          ticket.priority,
          ticket.status,
          `"${ticket.createdBy?.firstName} ${ticket.createdBy?.lastName}"`,
          `"${ticket.assignedTo?.firstName || ''} ${ticket.assignedTo?.lastName || ''}"`,
          `"${ticket.assignedTeam?.name || ''}"`,
          new Date(ticket.createdAt).toISOString(),
          ticket.resolution?.resolvedAt ? new Date(ticket.resolution.resolvedAt).toISOString() : ''
        ].join(','))
      ].join('\n');

      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename=tickets_export.csv');
      return res.send(csv);
    }

    res.json({
      success: true,
      data: tickets,
      count: tickets.length
    });

  } catch (error) {
    logger.error('Export error:', error);
    res.status(500).json({
      error: 'Server error exporting data',
      message_hi: 'डेटा निर्यात करने में सर्वर त्रुटि'
    });
  }
});

module.exports = router;