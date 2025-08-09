import { Scheme } from '../types/scheme';

export const schemes: Scheme[] = [
  {
    id: '1',
    name: {
      hi: 'प्रधानमंत्री आवास योजना',
      en: 'Pradhan Mantri Awas Yojana'
    },
    description: {
      hi: 'सभी के लिए किफायती आवास योजना',
      en: 'Affordable Housing for All scheme'
    },
    category: 'housing',
    eligibility: {
      hi: ['आर्थिक रूप से कमजोर वर्ग', 'निम्न आय समूह', 'मध्यम आय समूह I', 'मध्यम आय समूह II'],
      en: ['Economically Weaker Section (EWS)', 'Low Income Group (LIG)', 'Middle Income Group I (MIG-I)', 'Middle Income Group II (MIG-II)']
    },
    documents: {
      hi: ['आधार कार्ड', 'आय प्रमाण पत्र', 'जाति प्रमाण पत्र', 'बैंक खाता पासबुक'],
      en: ['Aadhaar Card', 'Income Certificate', 'Caste Certificate', 'Bank Account Passbook']
    },
    benefits: {
      hi: ['सब्सिडी दर पर गृह ऋण', 'कम ब्याज दर', 'प्रत्यक्ष लाभ अंतरण'],
      en: ['Subsidized Home Loans', 'Low Interest Rates', 'Direct Benefit Transfer']
    },
    applicationProcess: {
      hi: ['आधिकारिक वेबसाइट पर जाएं', 'ऑनलाइन आवेदन भरें', 'दस्तावेज अपलोड करें', 'आवेदन सबमिट करें'],
      en: ['Visit official website', 'Fill online application', 'Upload documents', 'Submit application']
    },
    officialWebsite: 'https://pmaymis.gov.in/',
    lastUpdated: '2024-01-15'
  },
  {
    id: '2',
    name: {
      hi: 'महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी योजना',
      en: 'Mahatma Gandhi National Rural Employment Guarantee Act'
    },
    description: {
      hi: 'ग्रामीण क्षेत्रों में 100 दिन का गारंटीशुदा रोजगार',
      en: '100 days guaranteed employment in rural areas'
    },
    category: 'employment',
    eligibility: {
      hi: ['ग्रामीण क्षेत्र का निवासी', '18 वर्ष से अधिक आयु', 'अकुशल शारीरिक कार्य करने की इच्छा'],
      en: ['Rural area resident', 'Above 18 years of age', 'Willing to do unskilled manual work']
    },
    documents: {
      hi: ['जॉब कार्ड', 'आधार कार्ड', 'बैंक खाता', 'पासपोर्ट फोटो'],
      en: ['Job Card', 'Aadhaar Card', 'Bank Account', 'Passport Photo']
    },
    benefits: {
      hi: ['₹261 प्रति दिन मजदूरी', 'गारंटीशुदा 100 दिन काम', 'सामाजिक सुरक्षा'],
      en: ['₹261 per day wages', 'Guaranteed 100 days work', 'Social Security']
    },
    applicationProcess: {
      hi: ['ग्राम पंचायत में आवेदन करें', 'जॉब कार्ड के लिए आवेदन करें', 'काम की मांग करें', 'मजदूरी प्राप्त करें'],
      en: ['Apply at Gram Panchayat', 'Apply for Job Card', 'Demand for work', 'Receive wages']
    },
    officialWebsite: 'https://nrega.nic.in/',
    lastUpdated: '2024-01-10'
  },
  {
    id: '3',
    name: {
      hi: 'आयुष्मान भारत योजना',
      en: 'Ayushman Bharat Scheme'
    },
    description: {
      hi: 'राष्ट्रीय स्वास्थ्य सुरक्षा योजना',
      en: 'National Health Protection Scheme'
    },
    category: 'healthcare',
    eligibility: {
      hi: ['गरीब और कमजोर परिवार', 'SECC 2011 डेटाबेस में शामिल', 'राष्ट्रीय खाद्य सुरक्षा अधिनियम के तहत'],
      en: ['Poor and vulnerable families', 'Included in SECC 2011 database', 'Under National Food Security Act']
    },
    documents: {
      hi: ['आधार कार्ड', 'राशन कार्ड', 'परिवार का आय प्रमाण पत्र'],
      en: ['Aadhaar Card', 'Ration Card', 'Family Income Certificate']
    },
    benefits: {
      hi: ['₹5 लाख तक का स्वास्थ्य बीमा', 'कैशलेस उपचार', 'सेकेंडरी और टर्शियरी केयर'],
      en: ['Health insurance up to ₹5 lakh', 'Cashless treatment', 'Secondary and tertiary care']
    },
    applicationProcess: {
      hi: ['पात्रता जांचें', 'आयुष्मान कार्ड बनवाएं', 'अस्पताल में उपचार कराएं'],
      en: ['Check eligibility', 'Get Ayushman Card', 'Get treatment at hospital']
    },
    officialWebsite: 'https://www.pmjay.gov.in/',
    lastUpdated: '2024-01-12'
  }
];