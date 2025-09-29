const express = require('express');
const nodemailer = require('nodemailer');
const twilio = require('twilio');
const { auth, adminAuth } = require('../middleware/auth');
const logger = require('../utils/logger');

const router = express.Router();

// Email transporter
let emailTransporter;
if (process.env.EMAIL_HOST && process.env.EMAIL_USER) {
  emailTransporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
}

// Twilio client
let twilioClient;
if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
  twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
}

// Send test email
router.post('/test/email', adminAuth, async (req, res) => {
  try {
    if (!emailTransporter) {
      return res.status(400).json({
        error: 'Email not configured',
        message_hi: 'ईमेल कॉन्फ़िगर नहीं किया गया'
      });
    }

    const { to, subject, content } = req.body;

    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: to || req.user.email,
      subject: subject || 'POWERGRID Helpdesk Test Email',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #28a745;">POWERGRID Smart Helpdesk</h2>
          <p>${content || 'This is a test email from POWERGRID Smart Helpdesk system.'}</p>
          <p style="color: #6c757d; font-size: 14px;">
            Sent at: ${new Date().toLocaleString('en-IN')}
          </p>
        </div>
      `
    };

    await emailTransporter.sendMail(mailOptions);

    logger.info(`Test email sent to ${to || req.user.email}`);

    res.json({
      success: true,
      message: 'Test email sent successfully',
      message_hi: 'परीक्षण ईमेल सफलतापूर्वक भेजा गया'
    });

  } catch (error) {
    logger.error('Test email error:', error);
    res.status(500).json({
      error: 'Failed to send test email',
      message_hi: 'परीक्षण ईमेल भेजने में असफल',
      details: error.message
    });
  }
});

// Send test SMS
router.post('/test/sms', adminAuth, async (req, res) => {
  try {
    if (!twilioClient) {
      return res.status(400).json({
        error: 'SMS not configured',
        message_hi: 'SMS कॉन्फ़िगर नहीं किया गया'
      });
    }

    const { to, message } = req.body;
    const phoneNumber = to || req.user.phone;

    if (!phoneNumber) {
      return res.status(400).json({
        error: 'Phone number required',
        message_hi: 'फ़ोन नंबर आवश्यक'
      });
    }

    const smsMessage = await twilioClient.messages.create({
      body: message || 'Test message from POWERGRID Smart Helpdesk system.',
      from: process.env.TWILIO_PHONE_NUMBER,
      to: phoneNumber
    });

    logger.info(`Test SMS sent to ${phoneNumber}`);

    res.json({
      success: true,
      message: 'Test SMS sent successfully',
      message_hi: 'परीक्षण SMS सफलतापूर्वक भेजा गया',
      messageSid: smsMessage.sid
    });

  } catch (error) {
    logger.error('Test SMS error:', error);
    res.status(500).json({
      error: 'Failed to send test SMS',
      message_hi: 'परीक्षण SMS भेजने में असफल',
      details: error.message
    });
  }
});

// Get notification preferences
router.get('/preferences', auth, async (req, res) => {
  try {
    const preferences = req.user.notificationPreferences;

    res.json({
      success: true,
      preferences: {
        email: preferences.email,
        sms: preferences.sms,
        push: preferences.push
      }
    });

  } catch (error) {
    logger.error('Notification preferences error:', error);
    res.status(500).json({
      error: 'Failed to fetch preferences',
      message_hi: 'प्राथमिकताएं प्राप्त करने में असफल'
    });
  }
});

// Update notification preferences
router.put('/preferences', auth, async (req, res) => {
  try {
    const { email, sms, push } = req.body;

    req.user.notificationPreferences = {
      email: email !== undefined ? email : req.user.notificationPreferences.email,
      sms: sms !== undefined ? sms : req.user.notificationPreferences.sms,
      push: push !== undefined ? push : req.user.notificationPreferences.push
    };

    await req.user.save();

    logger.info(`Notification preferences updated for ${req.user.email}`);

    res.json({
      success: true,
      message: 'Preferences updated successfully',
      message_hi: 'प्राथमिकताएं सफलतापूर्वक अपडेट की गईं',
      preferences: req.user.notificationPreferences
    });

  } catch (error) {
    logger.error('Update preferences error:', error);
    res.status(500).json({
      error: 'Failed to update preferences',
      message_hi: 'प्राथमिकताएं अपडेट करने में असफल'
    });
  }
});

// Send notification to user
async function sendNotification(userId, notification) {
  try {
    const User = require('../models/User');
    const user = await User.findById(userId);
    
    if (!user || !user.isActive) {
      logger.warn(`Notification not sent - user not found or inactive: ${userId}`);
      return;
    }

    const promises = [];

    // Send email if enabled
    if (user.notificationPreferences.email && emailTransporter) {
      const emailPromise = emailTransporter.sendMail({
        from: process.env.EMAIL_FROM,
        to: user.email,
        subject: notification.subject,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px;">
              <h2 style="color: #28a745;">POWERGRID Smart Helpdesk</h2>
              <div style="margin: 20px 0;">
                ${notification.content}
              </div>
              <hr style="border: none; border-top: 1px solid #dee2e6;">
              <p style="font-size: 14px; color: #6c757d;">
                Best regards,<br>
                POWERGRID IT Support Team<br>
                ${new Date().toLocaleString('en-IN')}
              </p>
            </div>
          </div>
        `
      });
      promises.push(emailPromise);
    }

    // Send SMS if enabled
    if (user.notificationPreferences.sms && user.phone && twilioClient) {
      const smsPromise = twilioClient.messages.create({
        body: notification.smsContent || notification.subject,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: user.phone
      });
      promises.push(smsPromise);
    }

    // Wait for all notifications to be sent
    await Promise.allSettled(promises);
    
    logger.info(`Notifications sent to user ${user.email}`);

  } catch (error) {
    logger.error('Send notification error:', error);
  }
}

// Notification templates
const templates = {
  ticketCreated: (ticket, language = 'hindi') => ({
    subject: `Ticket Created: ${ticket.ticketId} - ${ticket.title}`,
    content: language === 'hindi' 
      ? `<p>आपका सहायता अनुरोध प्राप्त हुआ है और टिकट आईडी <strong>${ticket.ticketId}</strong> सौंपा गया है।</p>
         <p><strong>विषय:</strong> ${ticket.title}</p>
         <p><strong>श्रेणी:</strong> ${ticket.category}</p>
         <p><strong>प्राथमिकता:</strong> ${ticket.priority}</p>
         <p>हमारी सहायता टीम आपके अनुरोध की समीक्षा करेगी और जल्द ही जवाब देगी।</p>`
      : `<p>Your support request has been received and assigned ticket ID <strong>${ticket.ticketId}</strong>.</p>
         <p><strong>Title:</strong> ${ticket.title}</p>
         <p><strong>Category:</strong> ${ticket.category}</p>
         <p><strong>Priority:</strong> ${ticket.priority}</p>
         <p>Our support team will review your request and respond soon.</p>`,
    smsContent: language === 'hindi'
      ? `POWERGRID: आपका टिकट ${ticket.ticketId} बनाया गया। विषय: ${ticket.title.substring(0, 50)}`
      : `POWERGRID: Your ticket ${ticket.ticketId} has been created. Subject: ${ticket.title.substring(0, 50)}`
  }),
  
  ticketAssigned: (ticket, assignee, language = 'hindi') => ({
    subject: `Ticket Assigned: ${ticket.ticketId}`,
    content: language === 'hindi'
      ? `<p>आपका टिकट <strong>${ticket.ticketId}</strong> ${assignee.firstName} ${assignee.lastName} को सौंपा गया है।</p>
         <p>वे जल्द ही आपकी समस्या पर काम शुरू करेंगे।</p>`
      : `<p>Your ticket <strong>${ticket.ticketId}</strong> has been assigned to ${assignee.firstName} ${assignee.lastName}.</p>
         <p>They will start working on your issue soon.</p>`
  }),

  ticketResolved: (ticket, language = 'hindi') => ({
    subject: `Ticket Resolved: ${ticket.ticketId}`,
    content: language === 'hindi'
      ? `<p>आपका टिकट <strong>${ticket.ticketId}</strong> हल हो गया है।</p>
         <p>कृपया हमारी सेवा को रेट करें।</p>`
      : `<p>Your ticket <strong>${ticket.ticketId}</strong> has been resolved.</p>
         <p>Please rate our service.</p>`
  })
};

module.exports = {
  router,
  sendNotification,
  templates
};