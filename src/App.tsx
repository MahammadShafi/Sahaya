import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import SchemeCard from './components/SchemeCard';
import Sidebar from './components/Sidebar';
import { useLanguage } from './hooks/useLanguage';
import { schemes } from './data/schemes';
import { Category } from './types/scheme';

function App() {
  const { language, toggleLanguage } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Register service worker
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('SW registered: ', registration);
        })
        .catch((registrationError) => {
          console.log('SW registration failed: ', registrationError);
        });
    }
  }, []);

  // Filter schemes based on search term and category
  const filteredSchemes = useMemo(() => {
    let filtered = schemes;

    // Filter by category
    if (activeCategory !== 'all') {
      filtered = filtered.filter(scheme => scheme.category === activeCategory);
    }

    // Filter by search term
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(scheme => 
        scheme.name[language].toLowerCase().includes(searchLower) ||
        scheme.description[language].toLowerCase().includes(searchLower) ||
        scheme.eligibility[language].some(item => item.toLowerCase().includes(searchLower)) ||
        scheme.benefits[language].some(benefit => benefit.toLowerCase().includes(searchLower))
      );
    }

    return filtered;
  }, [searchTerm, activeCategory, language]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        language={language}
        onToggleLanguage={toggleLanguage}
        onToggleMenu={() => setIsSidebarOpen(true)}
      />
      
      <div className="flex">
        <Sidebar 
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          language={language}
        />
        
        <main className="flex-1">
          <SearchBar 
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            language={language}
          />
          
          <CategoryFilter 
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            language={language}
          />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {filteredSchemes.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  {language === 'hi' 
                    ? 'कोई योजना नहीं मिली। कृपया अपनी खोज बदलें।'
                    : 'No schemes found. Please try a different search.'
                  }
                </p>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <p className="text-gray-600">
                    {language === 'hi' 
                      ? `${filteredSchemes.length} योजनाएं मिलीं`
                      : `Found ${filteredSchemes.length} schemes`
                    }
                  </p>
                </div>
                
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {filteredSchemes.map((scheme) => (
                    <SchemeCard 
                      key={scheme.id}
                      scheme={scheme}
                      language={language}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;