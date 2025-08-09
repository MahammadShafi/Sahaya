export interface Scheme {
  id: string;
  name: {
    hi: string;
    en: string;
  };
  description: {
    hi: string;
    en: string;
  };
  category: 'employment' | 'housing' | 'education' | 'healthcare' | 'agriculture' | 'women' | 'senior';
  eligibility: {
    hi: string[];
    en: string[];
  };
  documents: {
    hi: string[];
    en: string[];
  };
  benefits: {
    hi: string[];
    en: string[];
  };
  applicationProcess: {
    hi: string[];
    en: string[];
  };
  officialWebsite?: string;
  lastUpdated: string;
}

export type Language = 'hi' | 'en';
export type Category = 'all' | 'employment' | 'housing' | 'education' | 'healthcare' | 'agriculture' | 'women' | 'senior';