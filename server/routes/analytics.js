const express = require('express');
const { technicianAuth } = require('../middleware/auth');
const Ticket = require('../models/Ticket');
const logger = require('../utils/logger');

const router = express.Router();

// Get ticket analytics for technicians/admins
router.get('/tickets', technicianAuth, async (req, res) => {
  try {
    const { period = '30d' } = req.query;
    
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

    // Build filter based on user role
    let matchStage = { createdAt: { $gte: startDate } };
    
    if (req.user.role === 'technician') {
      const userTeams = req.user.teamAssignments.map(ta => ta.teamId);
      matchStage.$or = [
        { assignedTo: req.user._id },
        { assignedTeam: { $in: userTeams } }
      ];
    }

    const analytics = await Ticket.aggregate([
      { $match: matchStage },
      {
        $facet: {
          statusDistribution: [
            {
              $group: {
                _id: '$status',
                count: { $sum: 1 }
              }
            }
          ],
          priorityDistribution: [
            {
              $group: {
                _id: '$priority',
                count: { $sum: 1 }
              }
            }
          ],
          categoryDistribution: [
            {
              $group: {
                _id: '$category',
                count: { $sum: 1 }
              }
            },
            { $sort: { count: -1 } },
            { $limit: 10 }
          ],
          dailyTrends: [
            {
              $group: {
                _id: {
                  year: { $year: '$createdAt' },
                  month: { $month: '$createdAt' },
                  day: { $dayOfMonth: '$createdAt' }
                },
                created: { $sum: 1 },
                resolved: {
                  $sum: {
                    $cond: [{ $eq: ['$status', 'resolved'] }, 1, 0]
                  }
                }
              }
            },
            { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } }
          ]
        }
      }
    ]);

    res.json({
      success: true,
      period,
      analytics: analytics[0]
    });

  } catch (error) {
    logger.error('Analytics error:', error);
    res.status(500).json({
      error: 'Server error fetching analytics',
      message_hi: 'विश्लेषण प्राप्त करने में सर्वर त्रुटि'
    });
  }
});

module.exports = router;