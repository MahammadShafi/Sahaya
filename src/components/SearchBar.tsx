import React from 'react';
import { Search } from 'lucide-react';
import { Language } from '../types/scheme';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  language: Language;
}

const SearchBar: React.FC<SearchBarProps> = ({ 
  searchTerm, 
  onSearchChange, 
  language 
}) => {
  return (
    <div className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={
              language === 'hi' 
                ? 'योजना खोजें...' 
                : 'Search schemes...'
            }
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
          />
        </div>
      </div>
    </div>
  );
};

export default SearchBar;