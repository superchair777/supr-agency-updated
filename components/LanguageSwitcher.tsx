
import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex space-x-2 text-sm font-semibold uppercase tracking-widest">
      <button
        onClick={() => setLanguage('en')}
        className={`hover:opacity-70 transition-opacity ${language === 'en' ? 'underline' : ''}`}
        aria-pressed={language === 'en'}
      >
        EN
      </button>
      <span>/</span>
      <button
        onClick={() => setLanguage('th')}
        className={`hover:opacity-70 transition-opacity ${language === 'th' ? 'underline' : ''}`}
        aria-pressed={language === 'th'}
      >
        TH
      </button>
    </div>
  );
};

export default LanguageSwitcher;
