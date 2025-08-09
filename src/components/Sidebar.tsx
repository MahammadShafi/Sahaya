import React from 'react';
import { X, Phone, Mail, MapPin, Info } from 'lucide-react';
import { Language } from '../types/scheme';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, language }) => {
  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-50 md:hidden"
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-80 bg-white shadow-xl z-50 transform transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } md:relative md:translate-x-0`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              {language === 'hi' ? 'सहायता केंद्र' : 'Help Center'}
            </h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg md:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-6">
            {/* Contact Information */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center gap-2">
                <Phone className="w-5 h-5 text-blue-600" />
                {language === 'hi' ? 'संपर्क जानकारी' : 'Contact Information'}
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <Phone className="w-4 h-4 text-blue-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {language === 'hi' ? 'हेल्पलाइन' : 'Helpline'}
                    </p>
                    <p className="text-sm text-gray-600">1800-111-999</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <Mail className="w-4 h-4 text-green-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {language === 'hi' ? 'ईमेल सहायता' : 'Email Support'}
                    </p>
                    <p className="text-sm text-gray-600">help@sarkari-yojana.gov.in</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Local Offices */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-orange-600" />
                {language === 'hi' ? 'स्थानीय कार्यालय' : 'Local Offices'}
              </h3>
              <div className="space-y-3">
                <div className="p-3 bg-orange-50 rounded-lg">
                  <p className="text-sm font-medium text-gray-900">
                    {language === 'hi' ? 'जिला कलेक्टर कार्यालय' : 'District Collector Office'}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    {language === 'hi' 
                      ? 'सोमवार से शुक्रवार, 10:00 - 17:00'
                      : 'Monday to Friday, 10:00 AM - 5:00 PM'
                    }
                  </p>
                </div>
                
                <div className="p-3 bg-purple-50 rounded-lg">
                  <p className="text-sm font-medium text-gray-900">
                    {language === 'hi' ? 'ब्लॉक कार्यालय' : 'Block Office'}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    {language === 'hi' 
                      ? 'सोमवार से शनिवार, 10:00 - 16:00'
                      : 'Monday to Saturday, 10:00 AM - 4:00 PM'
                    }
                  </p>
                </div>
              </div>
            </div>

            {/* Important Information */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center gap-2">
                <Info className="w-5 h-5 text-red-600" />
                {language === 'hi' ? 'महत्वपूर्ण जानकारी' : 'Important Information'}
              </h3>
              <div className="space-y-2 text-sm text-gray-700">
                <p className="p-3 bg-red-50 rounded-lg">
                  {language === 'hi' 
                    ? '⚠️ कभी भी आवेदन के लिए पैसे न दें। सभी सरकारी योजनाएं निःशुल्क हैं।'
                    : '⚠️ Never pay money for applications. All government schemes are free.'
                  }
                </p>
                <p className="p-3 bg-yellow-50 rounded-lg">
                  {language === 'hi' 
                    ? '📋 हमेशा मूल दस्तावेजों की फोटोकॉपी जमा करें।'
                    : '📋 Always submit photocopies of original documents.'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;