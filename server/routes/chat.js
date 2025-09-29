const express = require('express');
const { body, validationResult } = require('express-validator');
const { auth } = require('../middleware/auth');
const { aiService } = require('../services/aiService');
const logger = require('../utils/logger');
const Ticket = require('../models/Ticket');

const router = express.Router();

// Chat with AI bot
router.post('/message', [
  auth,
  body('message').notEmpty().withMessage('Message is required'),
  body('context').optional().isObject()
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

    const { message, context } = req.body;
    const userLanguage = context?.language || req.user.preferredLanguage || 'hindi';

    logger.info(`Chat message from ${req.user.email}: ${message}`);

    // Generate AI response
    const aiResponse = await aiService.generateResponse(message, {
      language: userLanguage,
      user: req.user,
      ...context
    });

    // If AI suggests creating a ticket
    if (context?.createTicket && aiResponse.requiresHuman) {
      const classification = aiService.classifyTicket(message, userLanguage);
      
      const ticket = new Ticket({
        title: message.substring(0, 100) + (message.length > 100 ? '...' : ''),
        description: message,
        category: classification?.category || 'other',
        priority: classification?.suggestedPriority || 'medium',
        createdBy: req.user._id,
        source: 'chat',
        language: userLanguage,
        aiClassification: classification
      });

      await ticket.save();

      return res.json({
        success: true,
        response: userLanguage === 'hindi' 
          ? `मैं आपकी समस्या को समझ नहीं सका। मैंने आपके लिए टिकट ${ticket.ticketId} बनाया है। हमारी टीम जल्द ही आपसे संपर्क करेगी।`
          : `I couldn't resolve your issue automatically. I've created ticket ${ticket.ticketId} for you. Our team will contact you soon.`,
        ticketCreated: true,
        ticketId: ticket.ticketId,
        confidence: 0.9,
        requiresHuman: true
      });
    }

    // Suggest knowledge articles
    const suggestedArticles = await aiService.suggestKnowledgeArticles(message, 3);

    res.json({
      success: true,
      response: aiResponse.response,
      confidence: aiResponse.confidence,
      requiresHuman: aiResponse.requiresHuman,
      suggestedArticles: suggestedArticles.length > 0 ? suggestedArticles : undefined
    });

  } catch (error) {
    logger.error('Chat message error:', error);
    res.status(500).json({
      error: 'Server error processing message',
      message_hi: 'संदेश प्रसंस्करण में सर्वर त्रुटि',
      response: req.user.preferredLanguage === 'hindi'
        ? 'क्षमा करें, मुझे तकनीकी समस्या हो रही है। कृपया बाद में फिर कोशिश करें।'
        : 'Sorry, I\'m experiencing technical difficulties. Please try again later.'
    });
  }
});

// Get chat history (if implemented)
router.get('/history', auth, async (req, res) => {
  try {
    // This would retrieve chat history from database
    // For now, return empty array as chat history is not stored
    res.json({
      success: true,
      history: [],
      message: 'Chat history feature not implemented yet',
      message_hi: 'चैट इतिहास सुविधा अभी तक लागू नहीं की गई है'
    });
  } catch (error) {
    logger.error('Chat history error:', error);
    res.status(500).json({
      error: 'Server error fetching chat history',
      message_hi: 'चैट इतिहास प्राप्त करने में सर्वर त्रुटि'
    });
  }
});

// Quick actions (password reset, VPN help, etc.)
router.post('/quick-action', [
  auth,
  body('action').isIn(['password_reset', 'vpn_help', 'account_unlock', 'software_install']),
  body('details').optional().isObject()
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

    const { action, details } = req.body;
    const userLanguage = req.user.preferredLanguage || 'hindi';

    let response = {};

    switch (action) {
      case 'password_reset':
        response = {
          success: true,
          message: userLanguage === 'hindi' 
            ? 'पासवर्ड रीसेट के लिए, कृपया अपनी कर्मचारी आईडी के साथ help@powergrid.in पर ईमेल भेजें।'
            : 'For password reset, please email help@powergrid.in with your employee ID.',
          steps: userLanguage === 'hindi' ? [
            '1. help@powergrid.in पर ईमेल भेजें',
            '2. विषय में "Password Reset Request" लिखें',
            '3. अपनी कर्मचारी आईडी शामिल करें',
            '4. 2-4 घंटे में रिप्लाई की प्रतीक्षा करें'
          ] : [
            '1. Email help@powergrid.in',
            '2. Subject: "Password Reset Request"',
            '3. Include your employee ID',
            '4. Wait for reply within 2-4 hours'
          ]
        };
        break;

      case 'vpn_help':
        response = {
          success: true,
          message: userLanguage === 'hindi'
            ? 'VPN कनेक्शन में समस्या के लिए ये कदम अपनाएं:'
            : 'For VPN connection issues, follow these steps:',
          steps: userLanguage === 'hindi' ? [
            '1. VPN क्लाइंट को बंद करें',
            '2. 30 सेकंड प्रतीक्षा करें',
            '3. VPN क्लाइंट को फिर से खोलें',
            '4. यदि समस्या बनी रहे तो टिकट बनाएं'
          ] : [
            '1. Close VPN client completely',
            '2. Wait 30 seconds',
            '3. Reopen VPN client',
            '4. If issue persists, create a ticket'
          ]
        };
        break;

      case 'account_unlock':
        response = {
          success: true,
          message: userLanguage === 'hindi'
            ? 'खाता अनलॉक करने के लिए तुरंत सहायता:'
            : 'For immediate account unlock assistance:',
          steps: userLanguage === 'hindi' ? [
            '1. हेल्पडेस्क को 1800-XXX-XXXX पर कॉल करें',
            '2. अपनी कर्मचारी आईडी तैयार रखें',
            '3. या तुरंत टिकट बनाएं'
          ] : [
            '1. Call helpdesk at 1800-XXX-XXXX',
            '2. Keep your employee ID ready',
            '3. Or create a ticket immediately'
          ],
          urgent: true
        };
        break;

      case 'software_install':
        response = {
          success: true,
          message: userLanguage === 'hindi'
            ? 'सॉफ्टवेयर इंस्टॉलेशन के लिए अनुमोदन आवश्यक है:'
            : 'Software installation requires approval:',
          steps: userLanguage === 'hindi' ? [
            '1. सॉफ्टवेयर का नाम और संस्करण के साथ टिकट बनाएं',
            '2. व्यावसायिक औचित्य प्रदान करें',
            '3. मैनेजर की अनुमोदन की प्रतीक्षा करें',
            '4. IT टीम इंस्टॉलेशन करेगी'
          ] : [
            '1. Create ticket with software name and version',
            '2. Provide business justification',
            '3. Wait for manager approval',
            '4. IT team will handle installation'
          ]
        };
        break;
    }

    logger.info(`Quick action performed: ${action} by ${req.user.email}`);

    res.json(response);

  } catch (error) {
    logger.error('Quick action error:', error);
    res.status(500).json({
      error: 'Server error processing quick action',
      message_hi: 'त्वरित कार्रवाई प्रसंस्करण में सर्वर त्रुटि'
    });
  }
});

module.exports = router;