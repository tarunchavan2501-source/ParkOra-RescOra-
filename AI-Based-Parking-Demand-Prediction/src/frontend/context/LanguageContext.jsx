import React, { createContext, useContext, useState, useEffect } from 'react';
import en from '../locales/en.json';
import hi from '../locales/hi.json';

const translations = { en, hi };

const LanguageContext = createContext({
  language: 'en',
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: (key, fallback) => fallback || key,
});

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    try {
      return localStorage.getItem('parkwise_lang') || 'en';
    } catch (e) {
      return 'en';
    }
  });

  const setLanguage = (lang) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('parkwise_lang', lang);
    } catch (e) {}
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  useEffect(() => {
    document.documentElement.lang = language;
    if (language === 'hi') {
      document.body.classList.add('lang-hi');
    } else {
      document.body.classList.remove('lang-hi');
    }
  }, [language]);

  /**
   * Helper function to retrieve nested translation keys:
   * e.g., t('nav.finder') -> "Parking Finder" or "पार्किंग खोजें"
   */
  const t = (path, fallback = '') => {
    if (!path) return fallback;
    const keys = path.split('.');

    // Try selected language
    let current = translations[language];
    for (const k of keys) {
      if (current && current[k] !== undefined) {
        current = current[k];
      } else {
        current = null;
        break;
      }
    }
    if (current !== null && current !== undefined) return current;

    // Fallback to English
    let engCurrent = translations.en;
    for (const k of keys) {
      if (engCurrent && engCurrent[k] !== undefined) {
        engCurrent = engCurrent[k];
      } else {
        engCurrent = null;
        break;
      }
    }
    if (engCurrent !== null && engCurrent !== undefined) return engCurrent;

    return fallback || path;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

