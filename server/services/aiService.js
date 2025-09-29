const tf = require('@tensorflow/tfjs-node');
const natural = require('natural');
const sentiment = require('sentiment');
const compromise = require('compromise');
const logger = require('../utils/logger');

class AIService {
  constructor() {
    this.tokenizer = new natural.WordTokenizer();
    this.stemmer = natural.PorterStemmer;
    this.sentimentAnalyzer = new sentiment();
    this.classifier = null;
    this.isInitialized = false;
    
    // Hindi-English keyword mappings for bilingual support
    this.keywordMappings = {
      'password': ['पासवर्ड', 'गुप्तशब्द'],
      'reset': ['रीसेट', 'फिर से सेट'],
      'login': ['लॉगिन', 'प्रवेश'],
      'access': ['पहुंच', 'एक्सेस'],
      'computer': ['कंप्यूटर', 'कम्प्यूटर'],
      'network': ['नेटवर्क', 'संजाल'],
      'internet': ['इंटरनेट', 'अंतर्जाल'],
      'email': ['ईमेल', 'इलेक्ट्रॉनिक मेल'],
      'printer': ['प्रिंटर', 'मुद्रक'],
      'software': ['सॉफ्टवेयर', 'सॉफ़्टवेयर'],
      'hardware': ['हार्डवेयर', 'यंत्रावली'],
      'vpn': ['वीपीएन', 'वर्चुअल निजी नेटवर्क'],
      'server': ['सर्वर', 'सेवक'],
      'database': ['डेटाबेस', 'आंकड़ा आधार'],
      'backup': ['बैकअप', 'सुरक्षित प्रति'],
      'virus': ['वायरस', 'विषाणु'],
      'antivirus': ['एंटीवायरस', 'विषाणुरोधी']
    };
    
    // Category classification rules
    this.categoryRules = {
      'password_reset': {
        keywords: ['password', 'reset', 'forgot', 'change', 'update', 'पासवर्ड', 'रीसेट', 'भूल गया'],
        priority: 'medium'
      },
      'vpn': {
        keywords: ['vpn', 'virtual private network', 'remote access', 'वीपीएन', 'दूरस्थ पहुंच'],
        priority: 'high'
      },
      'email': {
        keywords: ['email', 'outlook', 'mail', 'inbox', 'ईमेल', 'मेल'],
        priority: 'medium'
      },
      'network': {
        keywords: ['network', 'internet', 'connection', 'wifi', 'नेटवर्क', 'इंटरनेट', 'कनेक्शन'],
        priority: 'high'
      },
      'hardware': {
        keywords: ['computer', 'laptop', 'monitor', 'keyboard', 'mouse', 'कंप्यूटर', 'लैपटॉप'],
        priority: 'medium'
      },
      'software': {
        keywords: ['application', 'software', 'program', 'install', 'सॉफ्टवेयर', 'एप्लीकेशन'],
        priority: 'medium'
      },
      'printer': {
        keywords: ['printer', 'print', 'printing', 'paper jam', 'प्रिंटर', 'मुद्रण'],
        priority: 'low'
      }
    };
  }

  async initialize() {
    try {
      logger.info('Initializing AI Service...');
      
      // Initialize NLP models
      await this.loadClassificationModel();
      
      this.isInitialized = true;
      logger.info('AI Service initialized successfully');
    } catch (error) {
      logger.error('Error initializing AI Service:', error);
      throw error;
    }
  }

  async loadClassificationModel() {
    // In production, load a pre-trained model
    // For now, we'll use rule-based classification with NLP enhancement
    logger.info('Loading classification model...');
    
    // This could be replaced with a real TensorFlow model
    this.classifier = {
      classify: (text) => this.classifyTicket(text)
    };
  }

  classifyTicket(text, language = 'auto') {
    if (!text) return null;
    
    const normalizedText = text.toLowerCase();
    const tokens = this.tokenizer.tokenize(normalizedText);
    const stems = tokens.map(token => this.stemmer.stem(token));
    
    // Detect language if not specified
    if (language === 'auto') {
      language = this.detectLanguage(text);
    }
    
    let bestMatch = {
      category: 'other',
      confidence: 0.1,
      priority: 'medium',
      keywords: []
    };
    
    // Find best matching category
    for (const [category, rules] of Object.entries(this.categoryRules)) {
      let matchScore = 0;
      const matchedKeywords = [];
      
      for (const keyword of rules.keywords) {
        const keywordLower = keyword.toLowerCase();
        
        // Direct keyword match
        if (normalizedText.includes(keywordLower)) {
          matchScore += 2;
          matchedKeywords.push(keyword);
        }
        
        // Stem match
        const keywordStems = this.tokenizer.tokenize(keywordLower)
          .map(token => this.stemmer.stem(token));
        
        for (const stem of keywordStems) {
          if (stems.includes(stem)) {
            matchScore += 1;
            matchedKeywords.push(keyword);
          }
        }
      }
      
      const confidence = Math.min(matchScore / rules.keywords.length, 1.0);
      
      if (confidence > bestMatch.confidence) {
        bestMatch = {
          category,
          confidence,
          priority: rules.priority,
          keywords: matchedKeywords
        };
      }
    }
    
    // Sentiment analysis
    const sentimentResult = this.sentimentAnalyzer.analyze(text);
    
    // Adjust priority based on sentiment
    if (sentimentResult.score < -3) {
      bestMatch.priority = this.increasePriority(bestMatch.priority);
    }
    
    return {
      category: bestMatch.category,
      confidence: bestMatch.confidence,
      suggestedPriority: bestMatch.priority,
      keywords: bestMatch.keywords,
      sentiment: {
        score: sentimentResult.score,
        label: sentimentResult.score > 0 ? 'positive' : 
               sentimentResult.score < 0 ? 'negative' : 'neutral'
      },
      language: language
    };
  }

  detectLanguage(text) {
    // Simple language detection based on character patterns
    const hindiPattern = /[\u0900-\u097F]/;
    const englishPattern = /[a-zA-Z]/;
    
    const hindiMatches = (text.match(hindiPattern) || []).length;
    const englishMatches = (text.match(englishPattern) || []).length;
    
    if (hindiMatches > englishMatches) {
      return 'hindi';
    } else if (englishMatches > hindiMatches) {
      return 'english';
    } else {
      return 'mixed';
    }
  }

  increasePriority(currentPriority) {
    const priorities = ['low', 'medium', 'high', 'critical'];
    const currentIndex = priorities.indexOf(currentPriority);
    return priorities[Math.min(currentIndex + 1, priorities.length - 1)];
  }

  async suggestAssignment(ticket) {
    try {
      // This would typically involve ML model prediction
      // For now, we'll use rule-based assignment
      
      const Team = require('../models/Team');
      const User = require('../models/User');
      
      // Find teams that handle this category
      const availableTeams = await Team.find({
        categories: ticket.category,
        isActive: true
      }).populate('members.user');
      
      if (availableTeams.length === 0) {
        return null;
      }
      
      // Find team with lowest current workload
      let bestTeam = null;
      let lowestWorkload = Infinity;
      
      for (const team of availableTeams) {
        let totalWorkload = 0;
        let activeMembers = 0;
        
        for (const member of team.members) {
          if (member.user.isActive) {
            totalWorkload += member.user.workload.current;
            activeMembers++;
          }
        }
        
        const averageWorkload = activeMembers > 0 ? totalWorkload / activeMembers : 0;
        
        if (averageWorkload < lowestWorkload) {
          lowestWorkload = averageWorkload;
          bestTeam = team;
        }
      }
      
      return {
        team: bestTeam,
        confidence: 0.8
      };
      
    } catch (error) {
      logger.error('Error in assignment suggestion:', error);
      return null;
    }
  }

  async generateResponse(query, context = {}) {
    try {
      // For production, integrate with OpenAI or similar service
      // This is a simplified rule-based response generator
      
      const classification = this.classifyTicket(query);
      const responses = {
        password_reset: {
          hindi: "आपका पासवर्ड रीसेट करने के लिए, कृपया अपनी कर्मचारी आईडी और पंजीकृत ईमेल प्रदान करें।",
          english: "To reset your password, please provide your employee ID and registered email address."
        },
        vpn: {
          hindi: "VPN कनेक्शन की समस्या के लिए, कृपया अपना VPN क्लाइंट बंद करके फिर से खोलें।",
          english: "For VPN connection issues, please close and restart your VPN client."
        },
        email: {
          hindi: "ईमेल की समस्या के लिए, कृपया अपना Outlook फिर से शुरू करें।",
          english: "For email issues, please restart your Outlook application."
        },
        network: {
          hindi: "नेटवर्क कनेक्शन की जांच के लिए, कृपया अपना ईथरनेट केबल या WiFi कनेक्शन देखें।",
          english: "To check network connection, please verify your ethernet cable or WiFi connection."
        }
      };
      
      const category = classification.category;
      const language = context.language || 'hindi';
      
      if (responses[category] && responses[category][language]) {
        return {
          response: responses[category][language],
          confidence: 0.8,
          requiresHuman: false
        };
      }
      
      return {
        response: language === 'hindi' 
          ? "मैं आपकी सहायता के लिए यहाँ हूँ। कृपया अपनी समस्या के बारे में अधिक जानकारी दें।"
          : "I'm here to help you. Please provide more details about your issue.",
        confidence: 0.3,
        requiresHuman: true
      };
      
    } catch (error) {
      logger.error('Error generating response:', error);
      return {
        response: "I'm experiencing technical difficulties. A human agent will assist you shortly.",
        confidence: 0,
        requiresHuman: true
      };
    }
  }

  async suggestKnowledgeArticles(ticketText, limit = 5) {
    try {
      const KnowledgeBase = require('../models/KnowledgeBase');
      
      // Extract keywords from ticket
      const classification = this.classifyTicket(ticketText);
      const searchTerms = classification.keywords;
      
      if (searchTerms.length === 0) {
        return [];
      }
      
      // Search knowledge base
      const articles = await KnowledgeBase.find({
        $or: [
          { $text: { $search: searchTerms.join(' ') } },
          { category: classification.category },
          { tags: { $in: searchTerms } }
        ],
        status: 'published',
        visibility: { $in: ['public', 'internal'] }
      })
      .sort({ 'usage.views': -1, score: { $meta: 'textScore' } })
      .limit(limit)
      .populate('author', 'firstName lastName');
      
      return articles;
      
    } catch (error) {
      logger.error('Error suggesting knowledge articles:', error);
      return [];
    }
  }
}

const aiService = new AIService();

async function initializeAI() {
  return await aiService.initialize();
}

module.exports = {
  aiService,
  initializeAI
};