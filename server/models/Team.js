const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  expertise: [{
    type: String,
    trim: true
  }],
  categories: [{
    type: String,
    enum: [
      'hardware', 'software', 'network', 'access_control', 'email',
      'vpn', 'password_reset', 'account_unlock', 'application_support',
      'printer', 'phone', 'other'
    ]
  }],
  lead: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  members: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    role: {
      type: String,
      enum: ['member', 'senior', 'lead'],
      default: 'member'
    },
    joinedAt: {
      type: Date,
      default: Date.now
    }
  }],
  workingHours: {
    start: {
      type: String,
      default: '09:00'
    },
    end: {
      type: String,
      default: '18:00'
    },
    timezone: {
      type: String,
      default: 'Asia/Kolkata'
    }
  },
  isActive: {
    type: Boolean,
    default: true
  },
  slaTargets: {
    responseTime: {
      low: Number,
      medium: Number,
      high: Number,
      critical: Number
    },
    resolutionTime: {
      low: Number,
      medium: Number,
      high: Number,
      critical: Number
    }
  },
  metrics: {
    totalTickets: {
      type: Number,
      default: 0
    },
    resolvedTickets: {
      type: Number,
      default: 0
    },
    averageResolutionTime: Number,
    satisfactionRating: Number
  }
}, {
  timestamps: true
});

teamSchema.index({ categories: 1, isActive: 1 });
teamSchema.index({ expertise: 1 });

module.exports = mongoose.model('Team', teamSchema);