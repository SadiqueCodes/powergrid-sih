import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translation resources
const resources = {
  en: {
    translation: {
      // Common
      'common.loading': 'Loading...',
      'common.save': 'Save',
      'common.cancel': 'Cancel',
      'common.delete': 'Delete',
      'common.edit': 'Edit',
      'common.view': 'View',
      'common.search': 'Search',
      'common.filter': 'Filter',
      'common.submit': 'Submit',
      'common.close': 'Close',
      'common.yes': 'Yes',
      'common.no': 'No',
      'common.success': 'Success',
      'common.error': 'Error',
      
      // Authentication
      'auth.login': 'Login',
      'auth.register': 'Register',
      'auth.logout': 'Logout',
      'auth.email': 'Email',
      'auth.password': 'Password',
      'auth.firstName': 'First Name',
      'auth.lastName': 'Last Name',
      'auth.employeeId': 'Employee ID',
      'auth.department': 'Department',
      'auth.designation': 'Designation',
      'auth.phone': 'Phone',
      'auth.location': 'Location',
      'auth.forgotPassword': 'Forgot Password?',
      'auth.loginTitle': 'Sign in to POWERGRID Helpdesk',
      'auth.registerTitle': 'Create Your Account',
      'auth.welcomeMessage': 'Welcome to POWERGRID Smart Helpdesk System',
      
      // Navigation
      'nav.dashboard': 'Dashboard',
      'nav.tickets': 'Tickets',
      'nav.chat': 'Chat Support',
      'nav.knowledge': 'Knowledge Base',
      'nav.profile': 'Profile',
      'nav.admin': 'Admin',
      'nav.users': 'Users',
      'nav.teams': 'Teams',
      'nav.analytics': 'Analytics',
      'nav.settings': 'Settings',
      
      // Dashboard
      'dashboard.welcome': 'Welcome back',
      'dashboard.myTickets': 'My Tickets',
      'dashboard.openTickets': 'Open Tickets',
      'dashboard.inProgress': 'In Progress',
      'dashboard.resolved': 'Resolved',
      'dashboard.quickActions': 'Quick Actions',
      'dashboard.createTicket': 'Create New Ticket',
      'dashboard.chatSupport': 'Chat Support',
      'dashboard.recentActivity': 'Recent Activity',
      
      // Tickets
      'tickets.title': 'Support Tickets',
      'tickets.createNew': 'Create New Ticket',
      'tickets.ticketId': 'Ticket ID',
      'tickets.subject': 'Subject',
      'tickets.category': 'Category',
      'tickets.priority': 'Priority',
      'tickets.status': 'Status',
      'tickets.assignedTo': 'Assigned To',
      'tickets.createdDate': 'Created Date',
      'tickets.description': 'Description',
      'tickets.attachments': 'Attachments',
      'tickets.comments': 'Comments',
      'tickets.addComment': 'Add Comment',
      'tickets.resolution': 'Resolution',
      
      // Categories
      'category.hardware': 'Hardware',
      'category.software': 'Software',
      'category.network': 'Network',
      'category.email': 'Email',
      'category.vpn': 'VPN',
      'category.password_reset': 'Password Reset',
      'category.account_unlock': 'Account Unlock',
      'category.printer': 'Printer',
      'category.phone': 'Phone',
      'category.other': 'Other',
      
      // Priority
      'priority.low': 'Low',
      'priority.medium': 'Medium',
      'priority.high': 'High',
      'priority.critical': 'Critical',
      
      // Status
      'status.open': 'Open',
      'status.in_progress': 'In Progress',
      'status.resolved': 'Resolved',
      'status.closed': 'Closed',
      'status.pending': 'Pending',
      'status.cancelled': 'Cancelled',
      
      // Chat
      'chat.title': 'AI Chat Support',
      'chat.placeholder': 'Type your message here...',
      'chat.send': 'Send',
      'chat.typing': 'AI is typing...',
      'chat.quickActions': 'Quick Actions',
      'chat.passwordReset': 'Password Reset',
      'chat.vpnHelp': 'VPN Help',
      'chat.accountUnlock': 'Account Unlock',
      
      // Knowledge Base
      'knowledge.title': 'Knowledge Base',
      'knowledge.searchPlaceholder': 'Search articles...',
      'knowledge.categories': 'Categories',
      'knowledge.popular': 'Popular Articles',
      'knowledge.recent': 'Recent Articles',
      'knowledge.helpful': 'Was this helpful?',
      
      // Profile
      'profile.title': 'My Profile',
      'profile.personalInfo': 'Personal Information',
      'profile.contactInfo': 'Contact Information',
      'profile.preferences': 'Preferences',
      'profile.language': 'Preferred Language',
      'profile.notifications': 'Notification Preferences',
      'profile.emailNotifications': 'Email Notifications',
      'profile.smsNotifications': 'SMS Notifications',
      'profile.pushNotifications': 'Push Notifications',
      
      // Admin
      'admin.dashboard': 'Admin Dashboard',
      'admin.userManagement': 'User Management',
      'admin.ticketManagement': 'Ticket Management',
      'admin.systemSettings': 'System Settings',
      'admin.reports': 'Reports & Analytics',
    }
  },
  hi: {
    translation: {
      // Common
      'common.loading': 'लोड हो रहा है...',
      'common.save': 'सेव करें',
      'common.cancel': 'रद्द करें',
      'common.delete': 'डिलीट करें',
      'common.edit': 'संपादित करें',
      'common.view': 'देखें',
      'common.search': 'खोजें',
      'common.filter': 'फ़िल्टर',
      'common.submit': 'सबमिट करें',
      'common.close': 'बंद करें',
      'common.yes': 'हाँ',
      'common.no': 'नहीं',
      'common.success': 'सफलता',
      'common.error': 'त्रुटि',
      
      // Authentication
      'auth.login': 'लॉगिन',
      'auth.register': 'रजिस्टर करें',
      'auth.logout': 'लॉगआउट',
      'auth.email': 'ईमेल',
      'auth.password': 'पासवर्ड',
      'auth.firstName': 'पहला नाम',
      'auth.lastName': 'अंतिम नाम',
      'auth.employeeId': 'कर्मचारी आईडी',
      'auth.department': 'विभाग',
      'auth.designation': 'पदनाम',
      'auth.phone': 'फोन',
      'auth.location': 'स्थान',
      'auth.forgotPassword': 'पासवर्ड भूल गए?',
      'auth.loginTitle': 'POWERGRID हेल्पडेस्क में साइन इन करें',
      'auth.registerTitle': 'अपना खाता बनाएं',
      'auth.welcomeMessage': 'POWERGRID स्मार्ट हेल्पडेस्क सिस्टम में आपका स्वागत है',
      
      // Navigation
      'nav.dashboard': 'डैशबोर्ड',
      'nav.tickets': 'टिकट',
      'nav.chat': 'चैट सहायता',
      'nav.knowledge': 'नॉलेज बेस',
      'nav.profile': 'प्रोफाइल',
      'nav.admin': 'एडमिन',
      'nav.users': 'उपयोगकर्ता',
      'nav.teams': 'टीमें',
      'nav.analytics': 'विश्लेषण',
      'nav.settings': 'सेटिंग्स',
      
      // Dashboard
      'dashboard.welcome': 'वापस आपका स्वागत है',
      'dashboard.myTickets': 'मेरे टिकट',
      'dashboard.openTickets': 'खुले टिकट',
      'dashboard.inProgress': 'प्रगति में',
      'dashboard.resolved': 'हल हो गया',
      'dashboard.quickActions': 'त्वरित कार्रवाई',
      'dashboard.createTicket': 'नया टिकट बनाएं',
      'dashboard.chatSupport': 'चैट सहायता',
      'dashboard.recentActivity': 'हाल की गतिविधि',
      
      // Tickets
      'tickets.title': 'सहायता टिकट',
      'tickets.createNew': 'नया टिकट बनाएं',
      'tickets.ticketId': 'टिकट आईडी',
      'tickets.subject': 'विषय',
      'tickets.category': 'श्रेणी',
      'tickets.priority': 'प्राथमिकता',
      'tickets.status': 'स्थिति',
      'tickets.assignedTo': 'सौंपा गया',
      'tickets.createdDate': 'निर्माण तिथि',
      'tickets.description': 'विवरण',
      'tickets.attachments': 'अटैचमेंट',
      'tickets.comments': 'टिप्पणियां',
      'tickets.addComment': 'टिप्पणी जोड़ें',
      'tickets.resolution': 'समाधान',
      
      // Categories
      'category.hardware': 'हार्डवेयर',
      'category.software': 'सॉफ्टवेयर',
      'category.network': 'नेटवर्क',
      'category.email': 'ईमेल',
      'category.vpn': 'वीपीएन',
      'category.password_reset': 'पासवर्ड रीसेट',
      'category.account_unlock': 'खाता अनलॉक',
      'category.printer': 'प्रिंटर',
      'category.phone': 'फोन',
      'category.other': 'अन्य',
      
      // Priority
      'priority.low': 'कम',
      'priority.medium': 'मध्यम',
      'priority.high': 'उच्च',
      'priority.critical': 'गंभीर',
      
      // Status
      'status.open': 'खुला',
      'status.in_progress': 'प्रगति में',
      'status.resolved': 'हल हो गया',
      'status.closed': 'बंद',
      'status.pending': 'लंबित',
      'status.cancelled': 'रद्द किया गया',
      
      // Chat
      'chat.title': 'AI चैट सहायता',
      'chat.placeholder': 'यहाँ अपना संदेश लिखें...',
      'chat.send': 'भेजें',
      'chat.typing': 'AI टाइप कर रहा है...',
      'chat.quickActions': 'त्वरित कार्रवाई',
      'chat.passwordReset': 'पासवर्ड रीसेट',
      'chat.vpnHelp': 'VPN सहायता',
      'chat.accountUnlock': 'खाता अनलॉक',
      
      // Knowledge Base
      'knowledge.title': 'नॉलेज बेस',
      'knowledge.searchPlaceholder': 'लेख खोजें...',
      'knowledge.categories': 'श्रेणियां',
      'knowledge.popular': 'लोकप्रिय लेख',
      'knowledge.recent': 'हाल के लेख',
      'knowledge.helpful': 'क्या यह सहायक था?',
      
      // Profile
      'profile.title': 'मेरी प्रोफाइल',
      'profile.personalInfo': 'व्यक्तिगत जानकारी',
      'profile.contactInfo': 'संपर्क जानकारी',
      'profile.preferences': 'प्राथमिकताएं',
      'profile.language': 'पसंदीदा भाषा',
      'profile.notifications': 'अधिसूचना प्राथमिकताएं',
      'profile.emailNotifications': 'ईमेल अधिसूचना',
      'profile.smsNotifications': 'SMS अधिसूचना',
      'profile.pushNotifications': 'पुश अधिसूचना',
      
      // Admin
      'admin.dashboard': 'एडमिन डैशबोर्ड',
      'admin.userManagement': 'उपयोगकर्ता प्रबंधन',
      'admin.ticketManagement': 'टिकट प्रबंधन',
      'admin.systemSettings': 'सिस्टम सेटिंग्स',
      'admin.reports': 'रिपोर्ट और विश्लेषण',
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'hi', // Default to Hindi
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    }
  });

export default i18n;