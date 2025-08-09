import React from 'react';
import { 
  Briefcase, 
  Home, 
  GraduationCap, 
  Heart, 
  Wheat, 
  Users,
  User
} from 'lucide-react';
import { Category, Language } from '../types/scheme';

interface CategoryFilterProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
  language: Language;
}

const categories = [
  { 
    id: 'all' as Category, 
    icon: Users,
    name: { hi: 'सभी', en: 'All' }
  },
  { 
    id: 'employment' as Category, 
    icon: Briefcase,
    name: { hi: 'रोजगार', en: 'Employment' }
  },
  { 
    id: 'housing' as Category, 
    icon: Home,
    name: { hi: 'आवास', en: 'Housing' }
  },
  { 
    id: 'education' as Category, 
    icon: GraduationCap,
    name: { hi: 'शिक्षा', en: 'Education' }
  },
  { 
    id: 'healthcare' as Category, 
    icon: Heart,
    name: { hi: 'स्वास्थ्य', en: 'Healthcare' }
  },
  { 
    id: 'agriculture' as Category, 
    icon: Wheat,
    name: { hi: 'कृषि', en: 'Agriculture' }
  },
  { 
    id: 'women' as Category, 
    icon: User,
    name: { hi: 'महिला', en: 'Women' }
  }
];

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  activeCategory,
  onCategoryChange,
  language
}) => {
  return (
    <div className="bg-white shadow-sm border-b sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex overflow-x-auto py-4 space-x-4 scrollbar-hide">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;
            
            return (
              <button
                key={category.id}
                onClick={() => onCategoryChange(category.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  isActive 
                    ? 'bg-orange-500 text-white shadow-md' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">
                  {category.name[language]}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryFilter;