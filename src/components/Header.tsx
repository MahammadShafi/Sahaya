import React from 'react';
import { Globe, Menu } from 'lucide-react';
import { Language } from '../types/scheme';

interface HeaderProps {
  language: Language;
  onToggleLanguage: () => void;
  onToggleMenu: () => void;
}

const Header: React.FC<HeaderProps> = ({ language, onToggleLanguage, onToggleMenu }) => {
  return (
    <header className="bg-gradient-to-r from-orange-500 to-green-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <button
              onClick={onToggleMenu}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors md:hidden"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl font-bold">
                {language === 'hi' ? 'सरकारी योजना' : 'Sarkari Yojana'}
              </h1>
              <p className="text-sm opacity-90">
                {language === 'hi' 
                  ? 'सरकारी योजनाओं की संपूर्ण गाइड' 
                  : 'Complete Guide to Government Schemes'
                }
              </p>
            </div>
          </div>
          
          <button
            onClick={onToggleLanguage}
            className="flex items-center space-x-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
          >
            <Globe className="w-5 h-5" />
            <span className="font-medium">
              {language === 'hi' ? 'English' : 'हिंदी'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;