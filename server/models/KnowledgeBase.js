const mongoose = require('mongoose');

const knowledgeBaseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  summary: {
    type: String,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: [
      'hardware', 'software', 'network', 'access_control', 'email',
      'vpn', 'password_reset', 'account_unlock', 'application_support',
      'printer', 'phone', 'other'
    ]
  },
  subcategory: {
    type: String,
    trim: true
  },
  tags: [String],
  keywords: [String],
  language: {
    type: String,
    enum: ['hindi', 'english', 'both'],
    default: 'both'
  },
  translations: {
    hindi: {
      title: String,
      content: String,
      summary: String
    },
    english: {
      title: String,
      content: String,
      summary: String
    }
  },
  difficulty: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    default: 'beginner'
  },
  attachments: [{
    filename: String,
    originalName: String,
    mimeType: String,
    path: String
  }],
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  lastUpdatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  },
  visibility: {
    type: String,
    enum: ['public', 'internal', 'restricted'],
    default: 'public'
  },
  accessGroups: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Team'
  }],
  usage: {
    views: {
      type: Number,
      default: 0
    },
    helpful: {
      type: Number,
      default: 0
    },
    notHelpful: {
      type: Number,
      default: 0
    },
    lastAccessed: Date
  },
  relatedArticles: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'KnowledgeBase'
  }],
  relatedTickets: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Ticket'
  }],
  aiGenerated: {
    type: Boolean,
    default: false
  },
  aiMetadata: {
    confidence: Number,
    sources: [String],
    generatedFrom: String
  }
}, {
  timestamps: true
});

// Indexes for search and filtering
knowledgeBaseSchema.index({ 
  title: 'text', 
  content: 'text', 
  summary: 'text', 
  tags: 'text',
  keywords: 'text'
});
knowledgeBaseSchema.index({ category: 1, status: 1 });
knowledgeBaseSchema.index({ language: 1, visibility: 1 });
knowledgeBaseSchema.index({ 'usage.views': -1 });

// Update views when accessed
knowledgeBaseSchema.methods.incrementViews = function() {
  this.usage.views += 1;
  this.usage.lastAccessed = new Date();
  return this.save();
};

module.exports = mongoose.model('KnowledgeBase', knowledgeBaseSchema);