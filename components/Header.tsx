
import React from 'react';
import InstagramIcon from './icons/InstagramIcon';
import FacebookIcon from './icons/FacebookIcon';
import TiktokIcon from './icons/TiktokIcon';
import LanguageSwitcher from './LanguageSwitcher';
import { useLanguage } from '../i18n/LanguageContext';

interface HeaderProps {
  onApplyClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onApplyClick }) => {
  const { t } = useLanguage();

  return (
    <header className="fixed top-0 left-0 right-0 z-20 p-4 sm:p-6 md:p-8 flex justify-between items-start mix-blend-difference text-white">
      <div>
        <h1 className="font-serif text-3xl md:text-4xl font-black tracking-wider">SUPR</h1>
        <div className="flex items-center space-x-4 mt-2">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:opacity-70 transition-opacity">
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:opacity-70 transition-opacity">
              <FacebookIcon className="w-5 h-5" />
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="hover:opacity-70 transition-opacity">
              <TiktokIcon className="w-5 h-5" />
            </a>
          </div>
      </div>
      <div className="flex items-center space-x-4">
        <LanguageSwitcher />
        <button 
          onClick={onApplyClick}
          className="text-sm font-semibold uppercase tracking-widest border border-white px-4 py-2 hover:bg-white hover:text-black transition-colors duration-300"
        >
          {t.applyNow}
        </button>
      </div>
    </header>
  );
};

export default Header;