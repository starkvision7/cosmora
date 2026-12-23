export const APP_CONFIG = {
  name: 'COSMORA',
  tagline: 'Your Personal Vedic Jyotish Assistant',
  description:
    'Premium AI-powered Vedic astrology platform for personalized Kundli, career, wealth, marriage, and life analysis.',

  // Defaults
  defaultLanguage: 'en' as const,
  defaultChartStyle: 'north-indian' as const,
  defaultAyanamsha: 'lahiri' as const,
  defaultHouseSystem: 'whole-sign' as const,

  // Limits
  freeMessageLimit: 10,

  // Premium plans
  premiumPlans: {
    monthly: {
      id: 'monthly',
      name: 'Monthly',
      price: 499,
      currency: 'INR',
      interval: 'month' as const,
      features: [
        'Unlimited AI consultations',
        'All divisional charts (D1–D60)',
        'Detailed Dasha analysis',
        'Career & wealth reports',
        'Marriage compatibility',
        'Yearly predictions',
        'Priority support',
      ],
    },
    yearly: {
      id: 'yearly',
      name: 'Yearly',
      price: 3999,
      currency: 'INR',
      interval: 'year' as const,
      features: [
        'Everything in Monthly',
        'Save ₹1989/year',
        'Life analysis report',
        'Remedial suggestions',
        'Multiple birth charts',
        'Export reports as PDF',
      ],
    },
  },

  // Supported languages
  supportedLanguages: ['en', 'hi', 'mr', 'gu'] as const,

  languageLabels: {
    en: { code: 'EN', name: 'English', native: 'English' },
    hi: { code: 'हिं', name: 'Hindi', native: 'हिन्दी' },
    mr: { code: 'मर', name: 'Marathi', native: 'मराठी' },
    gu: { code: 'ગુ', name: 'Gujarati', native: 'ગુજરાતી' },
  } as const,

  // Rashi names in supported languages
  rashiNames: {
    en: [
      'Aries', 'Taurus', 'Gemini', 'Cancer',
      'Leo', 'Virgo', 'Libra', 'Scorpio',
      'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces',
    ],
    hi: [
      'मेष', 'वृषभ', 'मिथुन', 'कर्क',
      'सिंह', 'कन्या', 'तुला', 'वृश्चिक',
      'धनु', 'मकर', 'कुम्भ', 'मीन',
    ],
    mr: [
      'मेष', 'वृषभ', 'मिथुन', 'कर्क',
      'सिंह', 'कन्या', 'तूळ', 'वृश्चिक',
      'धनु', 'मकर', 'कुंभ', 'मीन',
    ],
    gu: [
      'મેષ', 'વૃષભ', 'મિથુન', 'કર્ક',
      'સિંહ', 'કન્યા', 'તુલા', 'વૃશ્ચિક',
      'ધન', 'મકર', 'કુંભ', 'મીન',
    ],
  },

  // Graha names
  grahaNames: {
    en: ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'],
    hi: ['सूर्य', 'चन्द्र', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि', 'राहु', 'केतु'],
    mr: ['रवी', 'चंद्र', 'मंगळ', 'बुध', 'गुरू', 'शुक्र', 'शनी', 'राहू', 'केतू'],
    gu: ['સૂર્ય', 'ચંદ્ર', 'મંગળ', 'બુધ', 'ગુરુ', 'શુક્ર', 'શનિ', 'રાહુ', 'કેતુ'],
  },

  // Analysis modes
  analysisModes: [
    { id: 'career', label: 'Career', icon: '💼', description: '10th house, D10, Amatyakaraka analysis' },
    { id: 'wealth', label: 'Wealth', icon: '💰', description: 'Dhana Yogas, 2/5/9/11 houses, D2 Hora' },
    { id: 'marriage', label: 'Marriage', icon: '💍', description: '7th house, Venus/Jupiter, D9 Navamsha' },
    { id: 'business', label: 'Business', icon: '📊', description: '7th/10th houses, 2nd/11th, D10' },
    { id: 'life', label: 'Life', icon: '🌟', description: 'Complete chart analysis' },
    { id: 'general', label: 'General', icon: '🔮', description: 'Open-ended Jyotish consultation' },
  ],
} as const;

export type Language = (typeof APP_CONFIG.supportedLanguages)[number];
export type AnalysisMode = (typeof APP_CONFIG.analysisModes)[number]['id'];
