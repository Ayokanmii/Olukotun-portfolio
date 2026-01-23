import React, { useState } from 'react';
import './LanguageToggle.css';

const LanguageToggle = () => {
  const [language, setLanguage] = useState('en');
  
  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'fr' : 'en';
    setLanguage(newLang);
    // In a real app, you'd update context/state for translations
    console.log('Language changed to:', newLang);
  };

  return (
    <button 
      className="language-toggle"
      onClick={toggleLanguage}
      aria-label={`Switch to ${language === 'en' ? 'French' : 'English'}`}
    >
      {language === 'en' ? '🇫🇷 FR' : '🇬🇧 EN'}
    </button>
  );
};

export default LanguageToggle;