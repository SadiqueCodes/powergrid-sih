const Imap = require('imap');
const { simpleParser } = require('mailparser');
const logger = require('../utils/logger');
const Ticket = require('../models/Ticket');
const User = require('../models/User');
const { aiService } = require('./aiService');

class EmailMonitoringService {
  constructor() {
    this.imap = null;
    this.isRunning = false;
    this.reconnectDelay = 5000; // 5 seconds
    this.maxReconnectAttempts = 10;
    this.reconnectAttempts = 0;
  }

  async initialize() {
    if (!process.env.IMAP_HOST || !process.env.IMAP_USER || !process.env.IMAP_PASS) {
      logger.warn('Email monitoring not configured - IMAP credentials missing');
      return;
    }

    const config = {
      host: process.env.IMAP_HOST,
      port: parseInt(process.env.IMAP_PORT) || 993,
      tls: process.env.IMAP_TLS === 'true',
      user: process.env.IMAP_USER,
      password: process.env.IMAP_PASS,
      tlsOptions: {
        rejectUnauthorized: false
      }
    };

    this.imap = new Imap(config);
    this.setupEventHandlers();
  }

  setupEventHandlers() {
    this.imap.once('ready', () => {
      logger.info('Email monitoring service connected');
      this.reconnectAttempts = 0;
      this.openInbox();
    });

    this.imap.once('error', (err) => {
      logger.error('IMAP connection error:', err);
      this.handleReconnection();
    });

    this.imap.once('end', () => {
      logger.info('IMAP connection ended');
      this.isRunning = false;
      this.handleReconnection();
    });

    this.imap.on('mail', (numNewMsgs) => {
      logger.info(`${numNewMsgs} new email(s) received`);
      this.fetchNewEmails();
    });
  }

  async handleReconnection() {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      logger.error('Max reconnection attempts reached for email monitoring');
      return;
    }

    this.reconnectAttempts++;
    logger.info(`Attempting to reconnect email monitoring (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
    
    setTimeout(() => {
      if (this.imap) {
        this.imap.connect();
      }
    }, this.reconnectDelay * this.reconnectAttempts);
  }

  openInbox() {
    this.imap.openBox('INBOX', false, (err, box) => {
      if (err) {
        logger.error('Error opening inbox:', err);
        return;
      }
      logger.info('Inbox opened successfully');
      this.isRunning = true;
      // Fetch recent emails on startup
      this.fetchRecentEmails();
    });
  }

  fetchRecentEmails() {
    // Fetch emails from last 24 hours
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    
    this.imap.search(['UNSEEN', ['SINCE', yesterday]], (err, results) => {
      if (err) {
        logger.error('Error searching emails:', err);
        return;
      }

      if (results.length === 0) {
        logger.info('No new emails found');
        return;
      }

      logger.info(`Found ${results.length} unread emails`);
      this.processEmails(results);
    });
  }

  fetchNewEmails() {
    this.imap.search(['UNSEEN'], (err, results) => {
      if (err) {
        logger.error('Error searching new emails:', err);
        return;
      }

      if (results.length === 0) {
        return;
      }

      this.processEmails(results);
    });
  }

  async processEmails(uids) {
    const fetch = this.imap.fetch(uids, {
      bodies: '',
      markSeen: true
    });

    fetch.on('message', (msg, seqno) => {
      let buffer = '';
      
      msg.on('body', (stream, info) => {
        stream.on('data', (chunk) => {
          buffer += chunk.toString('utf8');
        });
        
        stream.once('end', async () => {
          try {
            const parsed = await simpleParser(buffer);
            await this.createTicketFromEmail(parsed);
          } catch (error) {
            logger.error('Error parsing email:', error);
          }
        });
      });
    });

    fetch.once('error', (err) => {
      logger.error('Error fetching emails:', err);
    });
  }

  async createTicketFromEmail(emailData) {
    try {
      // Extract sender information
      const senderEmail = emailData.from?.value?.[0]?.address;
      if (!senderEmail) {
        logger.warn('Email received without sender address');
        return;
      }

      // Find user by email
      const user = await User.findOne({ email: senderEmail });
      if (!user) {
        logger.warn(`Email received from unknown user: ${senderEmail}`);
        // Could create a guest user or forward to admin
        return;
      }

      // Extract subject and body
      const subject = emailData.subject || 'No Subject';
      const body = emailData.text || emailData.html || 'No content';

      // Use AI to classify the ticket
      const classification = aiService.classifyTicket(`${subject} ${body}`);

      // Create ticket
      const ticket = new Ticket({
        title: subject,
        description: body,
        category: classification?.category || 'other',
        priority: classification?.suggestedPriority || 'medium',
        createdBy: user._id,
        source: 'email',
        sourceReference: emailData.messageId,
        language: classification?.language || 'english',
        aiClassification: classification
      });

      // Handle attachments if any
      if (emailData.attachments && emailData.attachments.length > 0) {
        for (const attachment of emailData.attachments) {
          if (attachment.size < 10 * 1024 * 1024) { // 10MB limit
            ticket.attachments.push({
              filename: `email_${Date.now()}_${attachment.filename}`,
              originalName: attachment.filename,
              mimeType: attachment.contentType,
              size: attachment.size,
              content: attachment.content // In production, save to file system
            });
          }
        }
      }

      await ticket.save();
      
      logger.info(`Ticket created from email: ${ticket.ticketId} from ${senderEmail}`);

      // Auto-assign if possible
      const assignment = await aiService.suggestAssignment(ticket);
      if (assignment && assignment.team) {
        ticket.assignedTeam = assignment.team._id;
        await ticket.save();
        
        logger.info(`Ticket ${ticket.ticketId} auto-assigned to team ${assignment.team.name}`);
      }

      // Send confirmation email
      await this.sendConfirmationEmail(user.email, ticket);

    } catch (error) {
      logger.error('Error creating ticket from email:', error);
    }
  }

  async sendConfirmationEmail(recipientEmail, ticket) {
    try {
      const nodemailer = require('nodemailer');
      
      const transporter = nodemailer.createTransporter({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        secure: false,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });

      const mailOptions = {
        from: process.env.EMAIL_FROM,
        to: recipientEmail,
        subject: `Ticket Created: ${ticket.ticketId} - ${ticket.title}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px;">
              <h2 style="color: #28a745; margin-top: 0;">🎫 Ticket Created Successfully</h2>
              <p><strong>Ticket ID:</strong> ${ticket.ticketId}</p>
              <p><strong>Title:</strong> ${ticket.title}</p>
              <p><strong>Category:</strong> ${ticket.category}</p>
              <p><strong>Priority:</strong> ${ticket.priority}</p>
              <p><strong>Status:</strong> ${ticket.status}</p>
              <p><strong>Created:</strong> ${new Date(ticket.createdAt).toLocaleString('en-IN')}</p>
              
              <hr style="border: none; border-top: 1px solid #dee2e6; margin: 20px 0;">
              
              <p>Your support request has been received and assigned ticket ID <strong>${ticket.ticketId}</strong>.</p>
              <p>Our support team will review your request and respond as soon as possible.</p>
              
              <div style="background-color: #e9ecef; padding: 15px; border-radius: 3px; margin: 15px 0;">
                <p style="margin: 0;"><strong>What happens next?</strong></p>
                <ul style="margin: 10px 0 0 0; padding-left: 20px;">
                  <li>Your ticket will be assigned to the appropriate team</li>
                  <li>You'll receive updates via email</li>
                  <li>You can track progress in the helpdesk portal</li>
                </ul>
              </div>
              
              <p style="font-size: 14px; color: #6c757d;">
                Best regards,<br>
                POWERGRID IT Support Team
              </p>
            </div>
          </div>
        `
      };

      await transporter.sendMail(mailOptions);
      logger.info(`Confirmation email sent for ticket ${ticket.ticketId}`);
      
    } catch (error) {
      logger.error('Error sending confirmation email:', error);
    }
  }

  start() {
    if (!this.imap) {
      logger.warn('Email monitoring service not initialized');
      return;
    }

    logger.info('Starting email monitoring service...');
    this.imap.connect();
  }

  stop() {
    if (this.imap && this.isRunning) {
      logger.info('Stopping email monitoring service...');
      this.imap.end();
      this.isRunning = false;
    }
  }
}

const emailMonitoringService = new EmailMonitoringService();

async function startEmailMonitoring() {
  await emailMonitoringService.initialize();
  emailMonitoringService.start();
}

function stopEmailMonitoring() {
  emailMonitoringService.stop();
}

module.exports = {
  emailMonitoringService,
  startEmailMonitoring,
  stopEmailMonitoring
};