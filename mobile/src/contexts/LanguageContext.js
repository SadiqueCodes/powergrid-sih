import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LanguageContext = createContext({});

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('hi'); // Default to Hindi

  useEffect(() => {
    loadLanguagePreference();
  }, []);

  const loadLanguagePreference = async () => {
    try {
      const savedLanguage = await AsyncStorage.getItem('preferredLanguage');
      if (savedLanguage) {
        setLanguage(savedLanguage);
      }
    } catch (error) {
      console.error('Error loading language preference:', error);
    }
  };

  const changeLanguage = async (newLanguage) => {
    try {
      setLanguage(newLanguage);
      await AsyncStorage.setItem('preferredLanguage', newLanguage);
    } catch (error) {
      console.error('Error saving language preference:', error);
    }
  };

  const toggleLanguage = () => {
    const newLanguage = language === 'hi' ? 'en' : 'hi';
    changeLanguage(newLanguage);
  };

  const getLanguageLabel = (lang) => {
    switch (lang) {
      case 'hi':
        return 'हिंदी';
      case 'en':
        return 'English';
      default:
        return lang;
    }
  };

  // Translation function for mobile
  const t = (key) => {
    const translations = {
      // Common
      'loading': language === 'hi' ? 'लोड हो रहा है...' : 'Loading...',
      'save': language === 'hi' ? 'सेव करें' : 'Save',
      'cancel': language === 'hi' ? 'रद्द करें' : 'Cancel',
      'success': language === 'hi' ? 'सफलता' : 'Success',
      'error': language === 'hi' ? 'त्रुटि' : 'Error',
      
      // Auth
      'login': language === 'hi' ? 'लॉगिन' : 'Login',
      'email': language === 'hi' ? 'ईमेल' : 'Email',
      'password': language === 'hi' ? 'पासवर्ड' : 'Password',
      'forgotPassword': language === 'hi' ? 'पासवर्ड भूल गए?' : 'Forgot Password?',
      
      // Dashboard
      'welcome': language === 'hi' ? 'स्वागत है' : 'Welcome',
      'dashboard': language === 'hi' ? 'डैशबोर्ड' : 'Dashboard',
      'tickets': language === 'hi' ? 'टिकट' : 'Tickets',
      'chat': language === 'hi' ? 'चैट' : 'Chat',
      'knowledge': language === 'hi' ? 'नॉलेज बेस' : 'Knowledge Base',
      'profile': language === 'hi' ? 'प्रोफाइल' : 'Profile',
      
      // Tickets
      'createTicket': language === 'hi' ? 'नया टिकट बनाएं' : 'Create New Ticket',
      'openTickets': language === 'hi' ? 'खुले टिकट' : 'Open Tickets',
      'resolvedTickets': language === 'hi' ? 'हल हो गए टिकट' : 'Resolved Tickets',
      
      // Status
      'open': language === 'hi' ? 'खुला' : 'Open',
      'inProgress': language === 'hi' ? 'प्रगति में' : 'In Progress',
      'resolved': language === 'hi' ? 'हल हो गया' : 'Resolved',
      'closed': language === 'hi' ? 'बंद' : 'Closed'
    };

    return translations[key] || key;
  };

  const value = {
    language,
    changeLanguage,
    toggleLanguage,
    getLanguageLabel,
    t,
    availableLanguages: [
      { code: 'hi', label: 'हिंदी', flag: '🇮🇳' },
      { code: 'en', label: 'English', flag: '🇺🇸' }
    ]
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};