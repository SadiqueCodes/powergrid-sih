const express = require('express');
const axios = require('axios');
const { adminAuth } = require('../middleware/auth');
const Ticket = require('../models/Ticket');
const User = require('../models/User');
const logger = require('../utils/logger');

const router = express.Router();

// GLPI Integration
router.post('/glpi/sync', adminAuth, async (req, res) => {
  try {
    if (!process.env.GLPI_API_URL || !process.env.GLPI_API_TOKEN) {
      return res.status(400).json({
        error: 'GLPI integration not configured',
        message_hi: 'GLPI एकीकरण कॉन्फ़िगर नहीं किया गया'
      });
    }

    const glpiHeaders = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.GLPI_API_TOKEN}`
    };

    // Get recent tickets from GLPI
    const response = await axios.get(
      `${process.env.GLPI_API_URL}/Ticket`,
      {
        headers: glpiHeaders,
        params: {
          range: '0-50',
          order: 'DESC',
          sort: 'date_creation'
        }
      }
    );

    const glpiTickets = response.data;
    let imported = 0;
    let skipped = 0;

    for (const glpiTicket of glpiTickets) {
      // Check if ticket already exists
      const existingTicket = await Ticket.findOne({
        sourceReference: glpiTicket.id.toString(),
        source: 'glpi'
      });

      if (existingTicket) {
        skipped++;
        continue;
      }

      // Find user by email or create placeholder
      let user = await User.findOne({ email: glpiTicket.user_email });
      if (!user) {
        // Create a placeholder user or skip
        skipped++;
        continue;
      }

      // Map GLPI ticket to our format
      const ticket = new Ticket({
        title: glpiTicket.name || 'GLPI Import - No Title',
        description: glpiTicket.content || 'No description available',
        category: mapGLPICategory(glpiTicket.itilcategories_id),
        priority: mapGLPIPriority(glpiTicket.priority),
        status: mapGLPIStatus(glpiTicket.status),
        createdBy: user._id,
        source: 'glpi',
        sourceReference: glpiTicket.id.toString(),
        language: 'english'
      });

      await ticket.save();
      imported++;
    }

    logger.info(`GLPI sync completed: ${imported} imported, ${skipped} skipped`);

    res.json({
      success: true,
      message: `GLPI sync completed: ${imported} tickets imported`,
      message_hi: `GLPI समन्वयन पूर्ण: ${imported} टिकट आयात किए गए`,
      imported,
      skipped
    });

  } catch (error) {
    logger.error('GLPI sync error:', error);
    res.status(500).json({
      error: 'GLPI sync failed',
      message_hi: 'GLPI समन्वयन असफल',
      details: error.message
    });
  }
});

// SAP Solman Integration
router.post('/solman/sync', adminAuth, async (req, res) => {
  try {
    if (!process.env.SOLMAN_API_URL || !process.env.SOLMAN_USERNAME) {
      return res.status(400).json({
        error: 'Solman integration not configured',
        message_hi: 'Solman एकीकरण कॉन्फ़िगर नहीं किया गया'
      });
    }

    // SAP Solman API integration would go here
    // This is a placeholder implementation
    
    res.json({
      success: true,
      message: 'Solman sync feature coming soon',
      message_hi: 'Solman समन्वयन सुविधा जल्द आ रही है'
    });

  } catch (error) {
    logger.error('Solman sync error:', error);
    res.status(500).json({
      error: 'Solman sync failed',
      message_hi: 'Solman समन्वयन असफल'
    });
  }
});

// Test external system connectivity
router.get('/test/:system', adminAuth, async (req, res) => {
  try {
    const { system } = req.params;
    
    switch (system) {
      case 'glpi':
        if (!process.env.GLPI_API_URL) {
          return res.status(400).json({
            error: 'GLPI not configured',
            message_hi: 'GLPI कॉन्फ़िगर नहीं किया गया'
          });
        }
        
        try {
          const response = await axios.get(`${process.env.GLPI_API_URL}/getFullSession`, {
            timeout: 5000,
            headers: {
              'Authorization': `Bearer ${process.env.GLPI_API_TOKEN}`
            }
          });
          
          res.json({
            success: true,
            system: 'GLPI',
            status: 'Connected',
            message: 'GLPI connection successful',
            message_hi: 'GLPI कनेक्शन सफल'
          });
        } catch (error) {
          res.json({
            success: false,
            system: 'GLPI',
            status: 'Failed',
            error: error.message
          });
        }
        break;

      case 'solman':
        res.json({
          success: false,
          system: 'Solman',
          status: 'Not Implemented',
          message: 'Solman integration not yet implemented',
          message_hi: 'Solman एकीकरण अभी तक लागू नहीं किया गया'
        });
        break;

      default:
        res.status(400).json({
          error: 'Unknown system',
          message_hi: 'अज्ञात सिस्टम'
        });
    }

  } catch (error) {
    logger.error('Integration test error:', error);
    res.status(500).json({
      error: 'Integration test failed',
      message_hi: 'एकीकरण परीक्षण असफल'
    });
  }
});

// Helper functions
function mapGLPICategory(categoryId) {
  const categoryMap = {
    1: 'hardware',
    2: 'software',
    3: 'network',
    4: 'email',
    5: 'printer'
  };
  return categoryMap[categoryId] || 'other';
}

function mapGLPIPriority(priority) {
  const priorityMap = {
    1: 'low',
    2: 'low', 
    3: 'medium',
    4: 'high',
    5: 'critical'
  };
  return priorityMap[priority] || 'medium';
}

function mapGLPIStatus(status) {
  const statusMap = {
    1: 'open',
    2: 'in_progress',
    3: 'pending',
    4: 'resolved',
    5: 'closed',
    6: 'cancelled'
  };
  return statusMap[status] || 'open';
}

module.exports = router;