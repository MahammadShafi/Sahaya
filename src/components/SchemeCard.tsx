import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, CheckCircle, FileText, Users, ArrowRight } from 'lucide-react';
import { Scheme, Language } from '../types/scheme';

interface SchemeCardProps {
  scheme: Scheme;
  language: Language;
}

const SchemeCard: React.FC<SchemeCardProps> = ({ scheme, language }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getCategoryColor = (category: string) => {
    const colors = {
      employment: 'bg-blue-100 text-blue-800',
      housing: 'bg-green-100 text-green-800', 
      education: 'bg-purple-100 text-purple-800',
      healthcare: 'bg-red-100 text-red-800',
      agriculture: 'bg-yellow-100 text-yellow-800',
      women: 'bg-pink-100 text-pink-800',
      senior: 'bg-gray-100 text-gray-800'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(scheme.category)}`}>
                {language === 'hi' 
                  ? {
                      employment: 'रोजगार',
                      housing: 'आवास', 
                      education: 'शिक्षा',
                      healthcare: 'स्वास्थ्य',
                      agriculture: 'कृषि',
                      women: 'महिला',
                      senior: 'बुजुर्ग'
                    }[scheme.category]
                  : {
                      employment: 'Employment',
                      housing: 'Housing',
                      education: 'Education', 
                      healthcare: 'Healthcare',
                      agriculture: 'Agriculture',
                      women: 'Women',
                      senior: 'Senior Citizens'
                    }[scheme.category]
                }
              </span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {scheme.name[language]}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {scheme.description[language]}
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between w-full px-4 py-2 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors"
        >
          <span className="font-medium text-orange-700">
            {language === 'hi' ? 'विस्तार से देखें' : 'View Details'}
          </span>
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-orange-600" />
          ) : (
            <ChevronDown className="w-5 h-5 text-orange-600" />
          )}
        </button>

        {isExpanded && (
          <div className="mt-4 space-y-4 border-t pt-4">
            {/* Eligibility */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-blue-600" />
                <h4 className="font-semibold text-gray-900">
                  {language === 'hi' ? 'पात्रता' : 'Eligibility'}
                </h4>
              </div>
              <ul className="space-y-1">
                {scheme.eligibility[language].map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Documents */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-4 h-4 text-green-600" />
                <h4 className="font-semibold text-gray-900">
                  {language === 'hi' ? 'आवश्यक दस्तावेज' : 'Required Documents'}
                </h4>
              </div>
              <ul className="space-y-1">
                {scheme.documents[language].map((doc, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                    <ArrowRight className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-4 h-4 text-purple-600" />
                <h4 className="font-semibold text-gray-900">
                  {language === 'hi' ? 'लाभ' : 'Benefits'}
                </h4>
              </div>
              <ul className="space-y-1">
                {scheme.benefits[language].map((benefit, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Application Process */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">
                {language === 'hi' ? 'आवेदन प्रक्रिया' : 'Application Process'}
              </h4>
              <ol className="space-y-2">
                {scheme.applicationProcess[language].map((step, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="flex items-center justify-center w-6 h-6 bg-orange-100 text-orange-600 rounded-full text-xs font-medium flex-shrink-0">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Official Website */}
            {scheme.officialWebsite && (
              <div className="pt-2">
                <a
                  href={scheme.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>
                    {language === 'hi' ? 'आधिकारिक वेबसाइट' : 'Official Website'}
                  </span>
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SchemeCard;