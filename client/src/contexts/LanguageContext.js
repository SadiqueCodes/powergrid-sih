import React, { createContext, useContext, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const LanguageContext = createContext({});

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const { i18n } = useTranslation();
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'hi'; // Default to Hindi
  });

  useEffect(() => {
    // Update i18n language
    i18n.changeLanguage(language);
    
    // Save to localStorage
    localStorage.setItem('language', language);
    
    // Update document properties
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language, i18n]);

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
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

  const isRTL = language === 'ar';

  const value = {
    language,
    changeLanguage,
    toggleLanguage,
    getLanguageLabel,
    isRTL,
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