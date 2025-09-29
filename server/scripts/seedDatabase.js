require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// Import models
const User = require('../models/User');
const Team = require('../models/Team');
const KnowledgeBase = require('../models/KnowledgeBase');
const Ticket = require('../models/Ticket');

console.log('🌱 Starting database seeding...');

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/powergrid_helpdesk');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    console.log('🧹 Clearing existing data...');
    await Promise.all([
      User.deleteMany({}),
      Team.deleteMany({}),
      KnowledgeBase.deleteMany({}),
      Ticket.deleteMany({})
    ]);

    // Create Admin User
    console.log('👤 Creating admin user...');
    const adminUser = new User({
      employeeId: 'ADMIN001',
      email: 'admin@powergrid.in',
      password: 'admin123',
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin',
      department: 'IT Department',
      designation: 'System Administrator',
      phone: '+91-9999999999',
      location: 'Delhi',
      preferredLanguage: 'hindi',
      isActive: true
    });
    await adminUser.save();

    // Create Employee Users
    console.log('👥 Creating employee users...');
    const employees = [
      {
        employeeId: 'EMP001',
        email: 'employee@powergrid.in',
        password: 'password123',
        firstName: 'Rajesh',
        lastName: 'Kumar',
        role: 'employee',
        department: 'Operations',
        designation: 'Senior Engineer',
        phone: '+91-9876543210',
        location: 'Mumbai',
        preferredLanguage: 'hindi'
      },
      {
        employeeId: 'EMP002',
        email: 'priya.sharma@powergrid.in',
        password: 'password123',
        firstName: 'Priya',
        lastName: 'Sharma',
        role: 'employee',
        department: 'Finance',
        designation: 'Accounts Officer',
        phone: '+91-9876543211',
        location: 'Bangalore',
        preferredLanguage: 'hindi'
      },
      {
        employeeId: 'TECH001',
        email: 'technician@powergrid.in',
        password: 'tech123',
        firstName: 'Amit',
        lastName: 'Singh',
        role: 'technician',
        department: 'IT Support',
        designation: 'IT Support Specialist',
        phone: '+91-9876543212',
        location: 'Delhi',
        preferredLanguage: 'english'
      },
      {
        employeeId: 'MGR001',
        email: 'manager@powergrid.in',
        password: 'manager123',
        firstName: 'Sunita',
        lastName: 'Patel',
        role: 'manager',
        department: 'IT Department',
        designation: 'IT Manager',
        phone: '+91-9876543213',
        location: 'Chennai',
        preferredLanguage: 'hindi'
      }
    ];

    const createdEmployees = [];
    for (const emp of employees) {
      const user = new User(emp);
      await user.save();
      createdEmployees.push(user);
    }

    // Create Teams
    console.log('👨‍👩‍👧‍👦 Creating teams...');
    const teams = [
      {
        name: 'Hardware Support Team',
        description: 'Handles hardware-related issues and maintenance',
        expertise: ['hardware', 'computer repair', 'printer support'],
        categories: ['hardware', 'printer'],
        lead: createdEmployees.find(e => e.role === 'technician')._id,
        members: [
          {
            user: createdEmployees.find(e => e.role === 'technician')._id,
            role: 'lead'
          }
        ],
        slaTargets: {
          responseTime: { low: 24, medium: 8, high: 4, critical: 2 },
          resolutionTime: { low: 72, medium: 24, high: 8, critical: 4 }
        }
      },
      {
        name: 'Software Support Team',
        description: 'Handles software installations and configurations',
        expertise: ['software installation', 'application support', 'troubleshooting'],
        categories: ['software', 'application_support'],
        lead: adminUser._id,
        members: [
          {
            user: adminUser._id,
            role: 'lead'
          }
        ],
        slaTargets: {
          responseTime: { low: 24, medium: 4, high: 2, critical: 1 },
          resolutionTime: { low: 48, medium: 16, high: 8, critical: 2 }
        }
      },
      {
        name: 'Network Support Team',
        description: 'Handles network connectivity and VPN issues',
        expertise: ['network troubleshooting', 'vpn support', 'connectivity issues'],
        categories: ['network', 'vpn'],
        lead: createdEmployees.find(e => e.role === 'manager')._id,
        members: [
          {
            user: createdEmployees.find(e => e.role === 'manager')._id,
            role: 'lead'
          }
        ],
        slaTargets: {
          responseTime: { low: 12, medium: 4, high: 1, critical: 0.5 },
          resolutionTime: { low: 24, medium: 8, high: 4, critical: 1 }
        }
      }
    ];

    const createdTeams = [];
    for (const team of teams) {
      const newTeam = new Team(team);
      await newTeam.save();
      createdTeams.push(newTeam);
    }

    // Create Knowledge Base Articles
    console.log('📚 Creating knowledge base articles...');
    const knowledgeArticles = [
      {
        title: 'How to Reset Your Password',
        content: `
        <h3>Password Reset Procedure</h3>
        <p>To reset your POWERGRID account password, follow these steps:</p>
        <ol>
          <li>Contact IT Help Desk at ext. 1234 or email helpdesk@powergrid.in</li>
          <li>Provide your Employee ID and registered mobile number</li>
          <li>You will receive a temporary password via SMS</li>
          <li>Login with temporary password and change it immediately</li>
        </ol>
        <p><strong>Note:</strong> Password must contain at least 8 characters with uppercase, lowercase, numbers and special characters.</p>
        `,
        summary: 'Step-by-step guide to reset your POWERGRID account password',
        category: 'password_reset',
        tags: ['password', 'reset', 'login', 'account'],
        keywords: ['password', 'reset', 'forgot', 'login'],
        language: 'both',
        translations: {
          hindi: {
            title: 'अपना पासवर्ड रीसेट कैसे करें',
            content: `
            <h3>पासवर्ड रीसेट प्रक्रिया</h3>
            <p>अपना POWERGRID खाता पासवर्ड रीसेट करने के लिए, इन चरणों का पालन करें:</p>
            <ol>
              <li>IT हेल्प डेस्क से ext. 1234 पर संपर्क करें या helpdesk@powergrid.in पर ईमेल करें</li>
              <li>अपनी कर्मचारी आईडी और पंजीकृत मोबाइल नंबर प्रदान करें</li>
              <li>आपको SMS के माध्यम से एक अस्थायी पासवर्ड प्राप्त होगा</li>
              <li>अस्थायी पासवर्ड के साथ लॉगिन करें और इसे तुरंत बदलें</li>
            </ol>
            <p><strong>नोट:</strong> पासवर्ड में कम से कम 8 अक्षर होने चाहिए जिसमें बड़े अक्षर, छोटे अक्षर, संख्याएं और विशेष अक्षर हों।</p>
            `,
            summary: 'अपना POWERGRID खाता पासवर्ड रीसेट करने की चरणबद्ध गाइड'
          }
        },
        author: adminUser._id,
        status: 'published',
        visibility: 'public'
      },
      {
        title: 'VPN Connection Setup Guide',
        content: `
        <h3>Setting up VPN Connection</h3>
        <p>Follow these steps to configure VPN on your device:</p>
        <h4>Windows:</h4>
        <ol>
          <li>Open Settings > Network & Internet > VPN</li>
          <li>Click "Add a VPN connection"</li>
          <li>Choose "Windows (built-in)" as VPN provider</li>
          <li>Enter server details provided by IT team</li>
          <li>Enter your domain credentials</li>
        </ol>
        <h4>Mobile Device:</h4>
        <ol>
          <li>Download and install Cisco AnyConnect app</li>
          <li>Enter server address: vpn.powergrid.in</li>
          <li>Login with your domain credentials</li>
        </ol>
        `,
        summary: 'Complete guide to setup VPN connection on Windows and mobile devices',
        category: 'vpn',
        tags: ['vpn', 'connection', 'remote', 'cisco'],
        keywords: ['vpn', 'remote access', 'cisco', 'connection'],
        language: 'both',
        translations: {
          hindi: {
            title: 'VPN कनेक्शन सेटअप गाइड',
            content: `
            <h3>VPN कनेक्शन सेट करना</h3>
            <p>अपने डिवाइस पर VPN कॉन्फ़िगर करने के लिए इन चरणों का पालन करें:</p>
            <h4>Windows:</h4>
            <ol>
              <li>Settings > Network & Internet > VPN खोलें</li>
              <li>"Add a VPN connection" पर क्लिक करें</li>
              <li>VPN प्रदाता के रूप में "Windows (built-in)" चुनें</li>
              <li>IT टीम द्वारा प्रदान किए गए सर्वर विवरण दर्ज करें</li>
              <li>अपनी डोमेन क्रेडेंशियल दर्ज करें</li>
            </ol>
            <h4>मोबाइल डिवाइस:</h4>
            <ol>
              <li>Cisco AnyConnect ऐप डाउनलोड और इंस्टॉल करें</li>
              <li>सर्वर पता दर्ज करें: vpn.powergrid.in</li>
              <li>अपनी डोमेन क्रेडेंशियल के साथ लॉगिन करें</li>
            </ol>
            `,
            summary: 'Windows और मोबाइल डिवाइस पर VPN कनेक्शन सेट करने की पूरी गाइड'
          }
        },
        author: createdEmployees.find(e => e.role === 'technician')._id,
        status: 'published',
        visibility: 'public'
      },
      {
        title: 'Email Configuration for Outlook',
        content: `
        <h3>Outlook Email Configuration</h3>
        <p>Configure your POWERGRID email account in Microsoft Outlook:</p>
        <h4>Server Settings:</h4>
        <ul>
          <li><strong>Incoming server (IMAP):</strong> mail.powergrid.in</li>
          <li><strong>Port:</strong> 993 (SSL enabled)</li>
          <li><strong>Outgoing server (SMTP):</strong> smtp.powergrid.in</li>
          <li><strong>Port:</strong> 587 (TLS enabled)</li>
        </ul>
        <h4>Authentication:</h4>
        <ul>
          <li>Use your domain username (without @powergrid.in)</li>
          <li>Enter your network password</li>
        </ul>
        <p><strong>Troubleshooting:</strong> If connection fails, ensure you're connected to POWERGRID network or VPN.</p>
        `,
        summary: 'Step-by-step guide to configure POWERGRID email in Microsoft Outlook',
        category: 'email',
        tags: ['outlook', 'email', 'configuration', 'setup'],
        keywords: ['email', 'outlook', 'configuration', 'imap', 'smtp'],
        language: 'both',
        translations: {
          hindi: {
            title: 'Outlook के लिए ईमेल कॉन्फ़िगरेशन',
            content: `
            <h3>Outlook ईमेल कॉन्फ़िगरेशन</h3>
            <p>Microsoft Outlook में अपना POWERGRID ईमेल खाता कॉन्फ़िगर करें:</p>
            <h4>सर्वर सेटिंग्स:</h4>
            <ul>
              <li><strong>आने वाला सर्वर (IMAP):</strong> mail.powergrid.in</li>
              <li><strong>पोर्ट:</strong> 993 (SSL सक्षम)</li>
              <li><strong>बाहर जाने वाला सर्वर (SMTP):</strong> smtp.powergrid.in</li>
              <li><strong>पोर्ट:</strong> 587 (TLS सक्षम)</li>
            </ul>
            <h4>प्रमाणीकरण:</h4>
            <ul>
              <li>अपना डोमेन उपयोगकर्ता नाम उपयोग करें (@powergrid.in के बिना)</li>
              <li>अपना नेटवर्क पासवर्ड दर्ज करें</li>
            </ul>
            <p><strong>समस्या निवारण:</strong> यदि कनेक्शन विफल हो जाता है, तो सुनिश्चित करें कि आप POWERGRID नेटवर्क या VPN से जुड़े हैं।</p>
            `,
            summary: 'Microsoft Outlook में POWERGRID ईमेल कॉन्फ़िगर करने की चरणबद्ध गाइड'
          }
        },
        author: adminUser._id,
        status: 'published',
        visibility: 'public'
      }
    ];

    for (const article of knowledgeArticles) {
      const newArticle = new KnowledgeBase(article);
      await newArticle.save();
    }

    // Create Sample Tickets
    console.log('🎫 Creating sample tickets...');
    const sampleTickets = [
      {
        title: 'Password Reset Required',
        description: 'I forgot my password and need to reset it. Please help me recover access to my account.',
        category: 'password_reset',
        priority: 'medium',
        status: 'open',
        createdBy: createdEmployees[0]._id,
        source: 'web',
        language: 'english'
      },
      {
        title: 'VPN Connection Not Working',
        description: 'Unable to connect to VPN from home. Getting connection timeout error.',
        category: 'vpn',
        priority: 'high',
        status: 'in_progress',
        createdBy: createdEmployees[1]._id,
        assignedTo: createdEmployees.find(e => e.role === 'technician')._id,
        assignedTeam: createdTeams.find(t => t.name.includes('Network'))._id,
        source: 'mobile',
        language: 'hindi'
      },
      {
        title: 'Printer Not Working in Finance Department',
        description: 'The printer in Finance department (Floor 3) is not responding. Showing paper jam error.',
        category: 'printer',
        priority: 'low',
        status: 'resolved',
        createdBy: createdEmployees[1]._id,
        assignedTo: createdEmployees.find(e => e.role === 'technician')._id,
        assignedTeam: createdTeams.find(t => t.name.includes('Hardware'))._id,
        source: 'email',
        language: 'english',
        resolution: {
          content: 'Printer paper jam was cleared and maintenance was performed. Printer is now working normally.',
          resolvedBy: createdEmployees.find(e => e.role === 'technician')._id,
          resolvedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
          resolutionTime: 4 * 60 * 60 * 1000, // 4 hours in milliseconds
          satisfactionRating: 5,
          feedback: 'Quick resolution, excellent service!'
        }
      }
    ];

    for (const ticket of sampleTickets) {
      const newTicket = new Ticket(ticket);
      await newTicket.save();
    }

    console.log('✅ Database seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`- Users created: ${await User.countDocuments()}`);
    console.log(`- Teams created: ${await Team.countDocuments()}`);
    console.log(`- Knowledge articles created: ${await KnowledgeBase.countDocuments()}`);
    console.log(`- Tickets created: ${await Ticket.countDocuments()}`);
    
    console.log('\n🔐 Login Credentials:');
    console.log('Admin: admin@powergrid.in / admin123');
    console.log('Employee: employee@powergrid.in / password123');
    console.log('Technician: technician@powergrid.in / tech123');
    console.log('Manager: manager@powergrid.in / manager123');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
    process.exit(0);
  }
}

// Run the seeder
seedDatabase();