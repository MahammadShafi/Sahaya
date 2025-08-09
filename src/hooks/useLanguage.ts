import { useState, useEffect } from 'react';
import { Language } from '../types/scheme';

export const useLanguage = () => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('sarkari-yojana-language');
    return (saved as Language) || 'hi';
  });

  useEffect(() => {
    localStorage.setItem('sarkari-yojana-language', language);
    document.documentElement.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'hi' ? 'en' : 'hi');
  };

  return { language, setLanguage, toggleLanguage };
};