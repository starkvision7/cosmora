import type { Language } from '@/lib/config';

export interface TranslationStrings {
  nav: {
    home: string;
    kundli: string;
    chat: string;
    rashifal: string;
    compatibility: string;
    predictions: string;
    dashboard: string;
    generateKundli: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    pills: [string, string, string, string];
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{ title: string; description: string }>;
  };
  rashifalSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewAll: string;
    readMore: string;
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: Array<{ title: string; description: string }>;
  };
  cta: {
    title: string;
    subtitle: string;
    primary: string;
    secondary: string;
  };
  footer: {
    tagline: string;
    disclaimer: string;
    madeInIndia: string;
  };
  kundliPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    generateAnother: string;
    northIndian: string;
    southIndian: string;
    saveToDashboard: string;
    saved: string;
    chatAboutChart: string;
    tabs: {
      chart: string;
      planets: string;
      dasha: string;
      nakshatras: string;
      yogas: string;
      divisional: string;
    };
  };
  birthForm: {
    title: string;
    nameLabel: string;
    namePlaceholder: string;
    dobLabel: string;
    tobLabel: string;
    placeLabel: string;
    placePlaceholder: string;
    stateLabel: string;
    countryLabel: string;
    accuracyLabel: string;
    exact: string;
    approximate: string;
    unknown: string;
    submit: string;
    generating: string;
  };
  chatPage: {
    welcome: string;
    placeholder: string;
    send: string;
    newChat: string;
    chartLoaded: string;
    noChart: string;
    loadKundli: string;
    analysing: string;
    suggestedTitle: string;
    suggestedQuestions: string[];
  };
  rashifalPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    overall: string;
    career: string;
    finance: string;
    love: string;
    health: string;
    luckyNumber: string;
    luckyColor: string;
    viewDetails: string;
    backToAll: string;
  };
  compatibilityPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    person1: string;
    person2: string;
    calculate: string;
    calculating: string;
    totalScore: string;
    mangalDosha: string;
  };
  predictionsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    selectRashi: string;
    currentTransits: string;
  };
  dashboardPage: {
    eyebrow: string;
    welcomePrefix: string;
    subtitle: string;
    newKundli: string;
    newChat: string;
    settings: string;
    reports: string;
    savedCharts: string;
    chatSessions: string;
    savedReports: string;
  };
  settingsPage: {
    title: string;
    subtitle: string;
    profileTitle: string;
    fullName: string;
    email: string;
    preferencesTitle: string;
    chartStyle: string;
    languageLabel: string;
    saveButton: string;
    savedNotice: string;
    privacyTitle: string;
    clearChats: string;
    deleteData: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationStrings> = {
  en: {
    nav: {
      home: 'Home',
      kundli: 'Kundli',
      chat: 'AI Astrologer',
      rashifal: 'Rashifal',
      compatibility: 'Compatibility',
      predictions: 'Predictions',
      dashboard: 'Dashboard',
      generateKundli: 'Generate Kundli',
    },
    hero: {
      badge: 'Brihat Parashara Hora Shastra • Lahiri Ayanamsha',
      titleLine1: 'Unlock the Wisdom',
      titleLine2: 'of the Stars',
      subtitle:
        'Unfiltered AI Vedic Jyotish analysis rooted in classical Parashari & Jaimini Sutras. Raw planetary truth, exact Vimshottari Dashas, and direct Kundli diagnostics.',
      ctaPrimary: 'Generate Your Kundli',
      ctaSecondary: 'Chat with AI Astrologer',
      pills: [
        'Sidereal Lahiri Zodiac',
        'Whole Sign Bhavas',
        'D1–D30 Vargas',
        'Raw Jyotish Insights',
      ],
    },
    features: {
      eyebrow: 'Classical Jyotish Intelligence',
      title: 'Six Pillars of Vedic Precision',
      subtitle:
        'Built for Indian seekers first — blending authentic Sanskrit Jyotish principles with unfiltered, chart-backed AI interpretation.',
      items: [
        {
          title: 'AI Vedic Astrologer',
          description:
            'Ask blunt, direct questions about your Kundli, career, wealth, marriage, and difficult Dashas with raw chart-backed answers.',
        },
        {
          title: 'Personalised Kundli',
          description:
            'Accurate sidereal birth chart with Lahiri Ayanamsha, planetary degrees, and North/South Indian layouts.',
        },
        {
          title: 'Nakshatra Analysis',
          description:
            'Deep 27-Nakshatra and Pada interpretation covering ruling deity, Guna, and karma patterns.',
        },
        {
          title: 'Vimshottari Dasha',
          description:
            'Mahadasha, Antardasha, and Pratyantardasha timelines pinpointing exact planetary activation windows.',
        },
        {
          title: 'Kundli Matching',
          description:
            'Traditional 36-point Ashtakoota Milan with raw Mangal Dosha and cancellation checks.',
        },
        {
          title: 'Yearly Predictions',
          description:
            'Gochar transit-based annual forecasts for Saturn, Jupiter, and Rahu-Ketu shifts.',
        },
      ],
    },
    rashifalSection: {
      eyebrow: 'Gochar Transit Forecast',
      title: 'Daily Rashifal (दैनिक राशिफल)',
      subtitle: 'Raw, unfiltered Moon-transit readings across all 12 Vedic Rashis.',
      viewAll: 'View All 12 Rashis →',
      readMore: 'Read Full Rashifal →',
    },
    howItWorks: {
      eyebrow: 'How COSMORA Works',
      title: 'Three Steps to Raw Chart Clarity',
      subtitle: 'No sign-up wall. No sugarcoated horoscopes.',
      steps: [
        {
          title: 'Enter Birth Details',
          description:
            'Provide your date, exact birth time, and birthplace across 680+ Indian cities with automatic IST handling.',
        },
        {
          title: 'Engine Computes Your Chart',
          description:
            'Calculates sidereal Lagna, 9 Grahas, Nakshatras, Vargas (D1–D30), Yogas, and Vimshottari Dashas.',
        },
        {
          title: 'Get Raw Jyotish Answers',
          description:
            'Consult the AI Vedic Astrologer for blunt, evidence-backed analysis of your strengths, flaws, and timing.',
        },
      ],
    },
    cta: {
      title: 'Begin Your Vedic Journey',
      subtitle:
        'Generate your birth chart instantly, explore your Vimshottari Dasha periods, and consult the AI Vedic Astrologer — no sign-up required.',
      primary: 'Generate Your Kundli',
      secondary: 'Chat with AI Astrologer',
    },
    footer: {
      tagline:
        'Traditional Vedic Jyotish intelligence powered by classical Parashari & Jaimini frameworks.',
      disclaimer:
        'COSMORA provides traditional Vedic astrology interpretations for educational and informational purposes. Not a substitute for professional medical, legal, or financial advice.',
      madeInIndia: 'Made in India 🇮🇳',
    },
    kundliPage: {
      eyebrow: '✧ Sidereal Lahiri Birth Chart',
      title: 'Personalised Vedic Kundli',
      subtitle:
        'Computed using Lahiri Ayanamsha, Whole Sign houses, and classical Parashari rules.',
      generateAnother: 'Generate Another Kundli',
      northIndian: 'North Indian',
      southIndian: 'South Indian',
      saveToDashboard: 'Save to Dashboard',
      saved: 'Saved',
      chatAboutChart: 'Chat About This Chart',
      tabs: {
        chart: 'Birth Chart',
        planets: 'Planetary Positions',
        dasha: 'Vimshottari Dasha',
        nakshatras: 'Nakshatras',
        yogas: 'Yogas',
        divisional: 'Divisional Charts',
      },
    },
    birthForm: {
      title: 'Enter Birth Details',
      nameLabel: 'Full Name (Optional)',
      namePlaceholder: 'e.g. Aarav Sharma',
      dobLabel: 'Date of Birth',
      tobLabel: 'Time of Birth',
      placeLabel: 'Birthplace (City / Town)',
      placePlaceholder: 'Search Indian city (e.g. Pune, Mumbai, Ahmedabad)...',
      stateLabel: 'State',
      countryLabel: 'Country',
      accuracyLabel: 'Birth Time Accuracy',
      exact: 'Exact',
      approximate: 'Approximate',
      unknown: 'Unknown',
      submit: 'Generate Kundli',
      generating: 'Calculating Chart...',
    },
    chatPage: {
      welcome:
        '🙏 Namaste. I am your personal Vedic Jyotish assistant.\n\nAsk me anything about your Kundli — career, wealth, marriage, business, or difficult planetary periods. I give raw, unfiltered classical Jyotish readings without sugarcoating.',
      placeholder: 'Ask your Vedic Jyotish question...',
      send: 'Send',
      newChat: 'New Chat',
      chartLoaded: 'Chart Context Active',
      noChart: 'No Kundli Loaded',
      loadKundli: 'Generate Kundli First',
      analysing: 'Analysing your chart...',
      suggestedTitle: 'Ask the AI Vedic Astrologer',
      suggestedQuestions: [
        'What does my Kundli say about my career?',
        'Give me a raw analysis of my marriage prospects',
        'What is my current Mahadasha and is it favourable or harsh?',
        'Which industries suit my chart?',
        'When is my strongest financial period?',
        'Analyse my entire life — strengths, flaws, and hardships',
        'What yogas and doshas are in my chart?',
        'Should I do business or job?',
      ],
    },
    rashifalPage: {
      eyebrow: '✧ Gochar Transit Forecast',
      title: 'Daily Rashifal for All 12 Signs',
      subtitle: 'Raw, unfiltered Moon-transit predictions — both opportunities and warnings.',
      overall: 'Overall',
      career: 'Career',
      finance: 'Finance',
      love: 'Relationships',
      health: 'Health',
      luckyNumber: 'Lucky No.',
      luckyColor: 'Color',
      viewDetails: 'Full Analysis →',
      backToAll: '← All 12 Rashis',
    },
    compatibilityPage: {
      eyebrow: '✧ Ashtakoota Milan',
      title: 'Kundli Matching & Compatibility',
      subtitle: '36-point Gun Milan with raw Mangal Dosha and planetary evaluation.',
      person1: 'Partner 1 Birth Details',
      person2: 'Partner 2 Birth Details',
      calculate: 'Calculate Compatibility',
      calculating: 'Matching Charts...',
      totalScore: 'Ashtakoota Score',
      mangalDosha: 'Mangal Dosha Check',
    },
    predictionsPage: {
      eyebrow: '✧ Varshaphal & Gochar',
      title: 'Yearly Transit Predictions',
      subtitle: 'Select your Moon Rashi to inspect raw planetary transits and annual shifts.',
      selectRashi: 'Select Your Moon Sign (Rashi)',
      currentTransits: 'Current Planetary Positions (Sidereal Lahiri)',
    },
    dashboardPage: {
      eyebrow: '✧ Personal Jyotish Sanctuary',
      welcomePrefix: 'Namaste',
      subtitle: 'Manage your birth charts, AI consultations, and saved reports.',
      newKundli: 'New Kundli',
      newChat: 'New Chat',
      settings: 'Settings',
      reports: 'Reports',
      savedCharts: 'Saved Charts',
      chatSessions: 'Chat Sessions',
      savedReports: 'Saved Reports',
    },
    settingsPage: {
      title: 'Preferences & Privacy',
      subtitle: 'Customise your language, Kundli chart layout, and local data.',
      profileTitle: 'Personal Profile',
      fullName: 'Full Name',
      email: 'Email Address (Optional)',
      preferencesTitle: 'Astrology & Language Preferences',
      chartStyle: 'Preferred Kundli Chart Style',
      languageLabel: 'Website & AI Astrologer Language',
      saveButton: 'Save Preferences',
      savedNotice: 'Preferences saved successfully.',
      privacyTitle: 'Data & Privacy Controls',
      clearChats: 'Clear Chat History',
      deleteData: 'Delete Personal Birth Data',
    },
  },

  hi: {
    nav: {
      home: 'होम',
      kundli: 'कुंडली',
      chat: 'AI ज्योतिषी',
      rashifal: 'राशिफल',
      compatibility: 'गुण मिलान',
      predictions: 'वार्षिक फल',
      dashboard: 'डैशबोर्ड',
      generateKundli: 'कुंडली बनाएं',
    },
    hero: {
      badge: 'बृहत् पाराशर होरा शास्त्र • लाहिरी अयनांश',
      titleLine1: 'ग्रहों और नक्षत्रों का',
      titleLine2: 'यथार्थ ज्योतिष ज्ञान',
      subtitle:
        'पाराशरी और जैमिनी सूत्रों पर आधारित सटीक एवं स्पष्ट AI वैदिक ज्योतिष विश्लेषण। बिना किसी लाग-लपेट के सीधी कुंडली और दशा विवेचना।',
      ctaPrimary: 'अपनी कुंडली बनाएं',
      ctaSecondary: 'AI ज्योतिषी से पूछें',
      pills: [
        'निरयण लाहिरी राशिचक्र',
        'संपूर्ण भाव प्रणाली',
        'D1–D30 वर्ग कुंडली',
        'स्पष्ट और सीधा फलित',
      ],
    },
    features: {
      eyebrow: 'शास्त्रीय ज्योतिष विज्ञान',
      title: 'वैदिक ज्योतिष के छह स्तंभ',
      subtitle:
        'भारतीय उपयोगकर्ताओं के लिए निर्मित — प्रामाणिक संस्कृत ज्योतिष सिद्धांतों और स्पष्ट AI विश्लेषण का संगम।',
      items: [
        {
          title: 'AI वैदिक ज्योतिषी',
          description:
            'अपनी कुंडली, करियर, धन, विवाह और कठिन दशाओं के बारे में सीधे और स्पष्ट उत्तर प्राप्त करें।',
        },
        {
          title: 'व्यक्तिगत कुंडली',
          description:
            'लाहिरी अयनांश, सटीक ग्रह अंश और उत्तर/दक्षिण भारतीय शैली में पूर्ण जन्म कुंडली।',
        },
        {
          title: 'नक्षत्र विश्लेषण',
          description:
            '27 नक्षत्रों और चरणों के स्वामी, देवता, गुण और कर्म प्रभाव का गहन अध्ययन।',
        },
        {
          title: 'विंशोत्तरी दशा',
          description:
            'महादशा, अंतर्दशा और प्रत्यंतर्दशा की समय-सारिणी के साथ सटीक फलित समय।',
        },
        {
          title: 'कुंडली मिलान',
          description:
            '36 गुणों का अष्टकूट मिलान और मंगल दोष तथा उसके परिहार की स्पष्ट जांच।',
        },
        {
          title: 'वार्षिक भविष्यफल',
          description:
            'शनि, गुरु और राहु-केतु के गोचर पर आधारित वार्षिक राशिफल।',
        },
      ],
    },
    rashifalSection: {
      eyebrow: 'दैनिक गोचर फल',
      title: 'दैनिक राशिफल',
      subtitle: 'सभी 12 राशियों के लिए चंद्र गोचर आधारित सीधा और यथार्थ फल।',
      viewAll: 'सभी 12 राशियां देखें →',
      readMore: 'पूरा राशिफल पढ़ें →',
    },
    howItWorks: {
      eyebrow: 'COSMORA कैसे काम करता है',
      title: 'तीन सरल चरणों में सटीक विश्लेषण',
      subtitle: 'बिना लॉगिन के तुरंत उपयोग करें। कोई बनावटी भविष्यवाणी नहीं।',
      steps: [
        {
          title: 'जन्म विवरण दर्ज करें',
          description:
            'अपनी जन्म तिथि, समय और भारत के 680+ शहरों में से जन्म स्थान चुनें।',
        },
        {
          title: 'गणना इंजन कुंडली बनाता है',
          description:
            'निरयण लग्न, 9 ग्रह, नक्षत्र, वर्ग कुंडली (D1–D30), योग और विंशोत्तरी दशा की सटीक गणना।',
        },
        {
          title: 'सीधा और स्पष्ट फलित पाएं',
          description:
            'AI ज्योतिषी से अपनी कुंडली के मजबूत पक्ष, दोष और कठिन समय का बिना छिपाए विश्लेषण पाएं।',
        },
      ],
    },
    cta: {
      title: 'अपनी वैदिक यात्रा शुरू करें',
      subtitle:
        'तुरंत अपनी जन्म कुंडली बनाएं, विंशोत्तरी दशा देखें और AI वैदिक ज्योतिषी से परामर्श लें — बिना किसी साइन-अप के।',
      primary: 'कुंडली बनाएं',
      secondary: 'AI ज्योतिषी से बात करें',
    },
    footer: {
      tagline: 'पाराशरी और जैमिनी सिद्धांतों पर आधारित प्रामाणिक वैदिक ज्योतिष।',
      disclaimer:
        'COSMORA पारंपरिक वैदिक ज्योतिष व्याख्या प्रदान करता है। यह चिकित्सा, कानूनी या वित्तीय सलाह का विकल्प नहीं है।',
      madeInIndia: 'भारत में निर्मित 🇮🇳',
    },
    kundliPage: {
      eyebrow: '✧ निरयण लाहिरी जन्म कुंडली',
      title: 'व्यक्तिगत वैदिक कुंडली',
      subtitle: 'लाहिरी अयनांश और शास्त्रीय पाराशरी नियमों पर आधारित सटीक गणना।',
      generateAnother: 'नई कुंडली बनाएं',
      northIndian: 'उत्तर भारतीय',
      southIndian: 'दक्षिण भारतीय',
      saveToDashboard: 'डैशबोर्ड में सहेजें',
      saved: 'सहेजा गया',
      chatAboutChart: 'इस कुंडली पर बात करें',
      tabs: {
        chart: 'जन्म कुंडली',
        planets: 'ग्रह स्थिति',
        dasha: 'विंशोत्तरी दशा',
        nakshatras: 'नक्षत्र',
        yogas: 'योग',
        divisional: 'वर्ग कुंडली',
      },
    },
    birthForm: {
      title: 'जन्म विवरण दर्ज करें',
      nameLabel: 'पूरा नाम (वैकल्पिक)',
      namePlaceholder: 'जैसे: आरव शर्मा',
      dobLabel: 'जन्म तिथि',
      tobLabel: 'जन्म समय',
      placeLabel: 'जन्म स्थान (शहर / कस्बा)',
      placePlaceholder: 'शहर खोजें (जैसे: दिल्ली, मुंबई, पुणे)...',
      stateLabel: 'राज्य',
      countryLabel: 'देश',
      accuracyLabel: 'जन्म समय की सटीकता',
      exact: 'सटीक',
      approximate: 'अनुमानित',
      unknown: 'अज्ञात',
      submit: 'कुंडली बनाएं',
      generating: 'गणना हो रही है...',
    },
    chatPage: {
      welcome:
        '🙏 नमस्ते। मैं आपका व्यक्तिगत वैदिक ज्योतिष सहायक हूँ।\n\nअपनी कुंडली, करियर, धन, विवाह, व्यापार या कठिन दशाओं के बारे में पूछें। मैं बिना किसी मीठी बात या बनावट के सीधा शास्त्रीय विश्लेषण देता हूँ।',
      placeholder: 'अपना ज्योतिष प्रश्न पूछें...',
      send: 'भेजें',
      newChat: 'नई चर्चा',
      chartLoaded: 'कुंडली सक्रिय है',
      noChart: 'कोई कुंडली लोड नहीं है',
      loadKundli: 'पहले कुंडली बनाएं',
      analysing: 'आपकी कुंडली का विश्लेषण हो रहा है...',
      suggestedTitle: 'AI वैदिक ज्योतिषी से पूछें',
      suggestedQuestions: [
        'मेरी कुंडली करियर के बारे में क्या कहती है?',
        'मेरे विवाह और दांपत्य जीवन का स्पष्ट विश्लेषण करें',
        'मेरी वर्तमान महादशा कैसी है — शुभ या कष्टदायक?',
        'मेरे लिए कौन सा व्यवसाय या क्षेत्र उपयुक्त है?',
        'मेरा सबसे मजबूत आर्थिक समय कब आएगा?',
        'मेरे पूरे जीवन के मजबूत और कमजोर पक्ष बताएं',
        'मेरी कुंडली में कौन से योग और दोष हैं?',
        'मुझे नौकरी करनी चाहिए या व्यापार?',
      ],
    },
    rashifalPage: {
      eyebrow: '✧ दैनिक गोचर फल',
      title: 'सभी 12 राशियों का दैनिक राशिफल',
      subtitle: 'चंद्र गोचर पर आधारित सीधा और यथार्थ फल — अवसर और सावधानियाँ दोनों।',
      overall: 'संपूर्ण दिन',
      career: 'करियर',
      finance: 'धन और वित्त',
      love: 'संबंध',
      health: 'स्वास्थ्य',
      luckyNumber: 'शुभ अंक',
      luckyColor: 'शुभ रंग',
      viewDetails: 'विस्तृत फल →',
      backToAll: '← सभी 12 राशियां',
    },
    compatibilityPage: {
      eyebrow: '✧ अष्टकूट गुण मिलान',
      title: 'कुंडली मिलान और विवाह अनुकूलता',
      subtitle: '36 गुण मिलान और मंगल दोष की स्पष्ट जांच।',
      person1: 'वर / प्रथम व्यक्ति का विवरण',
      person2: 'वधू / द्वितीय व्यक्ति का विवरण',
      calculate: 'गुण मिलान देखें',
      calculating: 'मिलान हो रहा है...',
      totalScore: 'अष्टकूट स्कोर',
      mangalDosha: 'मंगल दोष जांच',
    },
    predictionsPage: {
      eyebrow: '✧ वर्षफल और गोचर',
      title: 'वार्षिक गोचर भविष्यफल',
      subtitle: 'वर्तमान ग्रह गोचर और वार्षिक प्रभाव देखने के लिए अपनी चंद्र राशि चुनें।',
      selectRashi: 'अपनी चंद्र राशि चुनें',
      currentTransits: 'वर्तमान ग्रह स्थिति (निरयण लाहिरी)',
    },
    dashboardPage: {
      eyebrow: '✧ व्यक्तिगत ज्योतिष कक्ष',
      welcomePrefix: 'नमस्ते',
      subtitle: 'अपनी सहेजी गई कुंडलियां, चैट और रिपोर्ट्स यहां देखें।',
      newKundli: 'नई कुंडली',
      newChat: 'नई चर्चा',
      settings: 'सेटिंग्स',
      reports: 'रिपोर्ट्स',
      savedCharts: 'सहेजी गई कुंडलियां',
      chatSessions: 'चैट सत्र',
      savedReports: 'सहेजी गई रिपोर्ट्स',
    },
    settingsPage: {
      title: 'प्राथमिकताएं और गोपनीयता',
      subtitle: 'अपनी भाषा, कुंडली शैली और स्थानीय डेटा प्रबंधित करें।',
      profileTitle: 'व्यक्तिगत विवरण',
      fullName: 'पूरा नाम',
      email: 'ईमेल पता (वैकल्पिक)',
      preferencesTitle: 'ज्योतिष और भाषा प्राथमिकताएं',
      chartStyle: 'पसंदीदा कुंडली शैली',
      languageLabel: 'वेबसाइट और AI ज्योतिषी की भाषा',
      saveButton: 'प्राथमिकताएं सहेजें',
      savedNotice: 'प्राथमिकताएं सफलतापूर्वक सहेजी गईं।',
      privacyTitle: 'डेटा और गोपनीयता नियंत्रण',
      clearChats: 'चैट इतिहास मिटाएं',
      deleteData: 'व्यक्तिगत जन्म डेटा हटाएं',
    },
  },

  mr: {
    nav: {
      home: 'मुख्यपृष्ठ',
      kundli: 'कुंडली',
      chat: 'AI ज्योतिषी',
      rashifal: 'राशीभविष्य',
      compatibility: 'गुणमिलन',
      predictions: 'वार्षिक फल',
      dashboard: 'डॅशबोर्ड',
      generateKundli: 'कुंडली बनवा',
    },
    hero: {
      badge: 'बृहत् पाराशर होरा शास्त्र • लाहिरी अयनांश',
      titleLine1: 'ग्रह आणि नक्षत्रांचे',
      titleLine2: 'स्पष्ट व अचूक ज्योतिष',
      subtitle:
        'पाराशरी आणि जैमिनी सूत्रांवर आधारित सखोल व थेट AI वैदिक ज्योतिष विश्लेषण. कोणताही आडपडदा न ठेवता खरी कुंडली व दशा फलादेश.',
      ctaPrimary: 'तुमची कुंडली बनवा',
      ctaSecondary: 'AI ज्योतिषाशी बोला',
      pills: [
        'निरयण लाहिरी राशीचक्र',
        'संपूर्ण भाव पद्धती',
        'D1–D30 वर्ग कुंडली',
        'थेट आणि स्पष्ट फलादेश',
      ],
    },
    features: {
      eyebrow: 'शास्त्रीय ज्योतिष ज्ञान',
      title: 'वैदिक ज्योतिषाचे सहा आधारस्तंभ',
      subtitle:
        'भारतीय साधकांसाठी खास — अस्सल संस्कृत ज्योतिष तत्त्वे आणि स्पष्ट AI विश्लेषणाचा संगम.',
      items: [
        {
          title: 'AI वैदिक ज्योतिषी',
          description:
            'तुमची कुंडली, करिअर, पैसा, विवाह आणि कठीण दशांबद्दल थेट व स्पष्ट प्रश्न विचारा आणि खरे उत्तर मिळवा.',
        },
        {
          title: 'वैयक्तिक कुंडली',
          description:
            'लाहिरी अयनांश, अचूक ग्रह अंश आणि उत्तर/दक्षिण भारतीय पद्धतीत संपूर्ण जन्म कुंडली.',
        },
        {
          title: 'नक्षत्र विश्लेषण',
          description:
            '२७ नक्षत्रे व चरणांचे स्वामी, देवता, गुण आणि कर्मफलाचे सखोल विवेचन.',
        },
        {
          title: 'विंशोत्तरी दशा',
          description:
            'महादशा, अंतर्दशा आणि प्रत्यंतर्दशा कालावधीसह ग्रहांच्या सक्रियतेची अचूक वेळ.',
        },
        {
          title: 'कुंडली जुळवणी',
          description:
            '३६ गुणांचे अष्टकूट मिलन आणि मंगळ दोष व त्याच्या परिहाराची थेट तपासणी.',
        },
        {
          title: 'वार्षिक भविष्यफल',
          description:
            'शनी, गुरू आणि राहू-केतूच्या गोचरानुसार वार्षिक फलादेश.',
        },
      ],
    },
    rashifalSection: {
      eyebrow: 'दैनिक गोचर फलादेश',
      title: 'दैनिक राशीभविष्य',
      subtitle: 'सर्व १२ राशींसाठी चंद्र गोचरावर आधारित थेट व स्पष्ट भविष्यफल.',
      viewAll: 'सर्व १२ राशी पहा →',
      readMore: 'संपूर्ण राशीभविष्य वाचा →',
    },
    howItWorks: {
      eyebrow: 'COSMORA कसे कार्य करते',
      title: 'तीन सोप्या टप्प्यांत स्पष्ट विश्लेषण',
      subtitle: 'लॉगिनची गरज नाही. कोणतीही खोटी किंवा गोड बोलणारी भविष्यवाणी नाही.',
      steps: [
        {
          title: 'जन्म तपशील भरा',
          description:
            'तुमची जन्मतारीख, अचूक जन्मवेळ आणि भारतातील ६८०+ शहरांमधून जन्मठिकाण निवडा.',
        },
        {
          title: 'इंजिन कुंडली तयार करते',
          description:
            'निरयण लग्न, ९ ग्रह, नक्षत्रे, वर्ग कुंडल्या (D1–D30), योग आणि विंशोत्तरी दशा यांची अचूक गणना.',
        },
        {
          title: 'थेट आणि खरे फलादेश मिळवा',
          description:
            'AI ज्योतिषाकडून तुमच्या पत्रिकेतील बलस्थाने, दोष आणि कठीण काळाचे स्पष्ट विश्लेषण मिळवा.',
        },
      ],
    },
    cta: {
      title: 'तुमचा वैदिक प्रवास सुरू करा',
      subtitle:
        'तात्काळ जन्म कुंडली तयार करा, विंशोत्तरी दशा पहा आणि AI वैदिक ज्योतिषाचा सल्ला घ्या — नोंदणी आवश्यक नाही.',
      primary: 'कुंडली बनवा',
      secondary: 'AI ज्योतिषाशी बोला',
    },
    footer: {
      tagline: 'पाराशरी आणि जैमिनी तत्त्वांवर आधारित अस्सल वैदिक ज्योतिष.',
      disclaimer:
        'COSMORA पारंपारिक वैदिक ज्योतिष माहिती देते. हा वैद्यकीय, कायदेशीर किंवा आर्थिक सल्ल्याचा पर्याय नाही.',
      madeInIndia: 'भारतात निर्मित 🇮🇳',
    },
    kundliPage: {
      eyebrow: '✧ निरयण लाहिरी जन्म कुंडली',
      title: 'वैयक्तिक वैदिक कुंडली',
      subtitle: 'लाहिरी अयनांश आणि पाराशरी नियमांवर आधारित अचूक गणित.',
      generateAnother: 'नवीन कुंडली बनवा',
      northIndian: 'उत्तर भारतीय',
      southIndian: 'दक्षिण भारतीय',
      saveToDashboard: 'डॅशबोर्डवर जतन करा',
      saved: 'जतन केले',
      chatAboutChart: 'या कुंडलीवर चर्चा करा',
      tabs: {
        chart: 'जन्म कुंडली',
        planets: 'ग्रह स्थिती',
        dasha: 'विंशोत्तरी दशा',
        nakshatras: 'नक्षत्रे',
        yogas: 'योग',
        divisional: 'वर्ग कुंडली',
      },
    },
    birthForm: {
      title: 'जन्म तपशील भरा',
      nameLabel: 'पूर्ण नाव (ऐच्छिक)',
      namePlaceholder: 'उदा. आरव कुलकर्णी',
      dobLabel: 'जन्मतारीख',
      tobLabel: 'जन्मवेळ',
      placeLabel: 'जन्मठिकाण (शहर / गाव)',
      placePlaceholder: 'शहर शोधा (उदा. पुणे, मुंबई, नाशिक)...',
      stateLabel: 'राज्य',
      countryLabel: 'देश',
      accuracyLabel: 'जन्मवेळेची अचूकता',
      exact: 'अचूक',
      approximate: 'अंदाजे',
      unknown: 'माहीत नाही',
      submit: 'कुंडली बनवा',
      generating: 'कुंडली तयार होत आहे...',
    },
    chatPage: {
      welcome:
        '🙏 नमस्कार. मी तुमचा वैयक्तिक वैदिक ज्योतिष सहाय्यक आहे.\n\nतुमची कुंडली, करिअर, पैसा, विवाह, व्यवसाय किंवा कठीण दशांबद्दल विचारा. मी कोणतीही आढेवेढे न घेता थेट शास्त्रीय फलादेश देतो.',
      placeholder: 'तुमचा ज्योतिष प्रश्न विचारा...',
      send: 'पाठवा',
      newChat: 'नवीन संवाद',
      chartLoaded: 'कुंडली सक्रिय आहे',
      noChart: 'कुंडली लोड केलेली नाही',
      loadKundli: 'आधी कुंडली बनवा',
      analysing: 'तुमच्या कुंडलीचे विश्लेषण सुरू आहे...',
      suggestedTitle: 'AI वैदिक ज्योतिषाला विचारा',
      suggestedQuestions: [
        'माझ्या करिअरबद्दल माझी कुंडली काय सांगते?',
        'माझ्या विवाहाचे आणि वैवाहिक जीवनाचे स्पष्ट विश्लेषण करा',
        'माझी सध्याची महादशा कशी आहे — शुभ की त्रासदायक?',
        'माझ्यासाठी कोणते क्षेत्र किंवा व्यवसाय योग्य आहे?',
        'माझा सर्वात मजबूत आर्थिक काळ कधी येईल?',
        'माझ्या संपूर्ण आयुष्यातील बलस्थाने आणि अडचणी सांगा',
        'माझ्या पत्रिकेत कोणते योग आणि दोष आहेत?',
        'मी नोकरी करावी की व्यवसाय?',
      ],
    },
    rashifalPage: {
      eyebrow: '✧ दैनिक गोचर फलादेश',
      title: 'सर्व १२ राशींचे दैनिक राशीभविष्य',
      subtitle: 'चंद्र गोचरावर आधारित थेट आणि स्पष्ट फलादेश — संधी आणि इशारे दोन्ही.',
      overall: 'एकूण दिवस',
      career: 'करिअर',
      finance: 'आर्थिक स्थिती',
      love: 'नातेसंबंध',
      health: 'आरोग्य',
      luckyNumber: 'शुभ अंक',
      luckyColor: 'शुभ रंग',
      viewDetails: 'सविस्तर फलादेश →',
      backToAll: '← सर्व १२ राशी',
    },
    compatibilityPage: {
      eyebrow: '✧ अष्टकूट गुणमिलन',
      title: 'कुंडली जुळवणी आणि विवाह अनुकूलता',
      subtitle: '३६ गुणमिलन आणि मंगळ दोषाची स्पष्ट तपासणी.',
      person1: 'पहिल्या व्यक्तीचा जन्म तपशील',
      person2: 'दुसऱ्या व्यक्तीचा जन्म तपशील',
      calculate: 'गुणमिलन तपासा',
      calculating: 'जुळवणी सुरू आहे...',
      totalScore: 'अष्टकूट गुण',
      mangalDosha: 'मंगळ दोष तपासणी',
    },
    predictionsPage: {
      eyebrow: '✧ वर्षफल आणि गोचर',
      title: 'वार्षिक गोचर भविष्यफल',
      subtitle: 'सध्याचे ग्रह गोचर आणि वार्षिक परिणाम पाहण्यासाठी तुमची चंद्र रास निवडा.',
      selectRashi: 'तुमची चंद्र रास निवडा',
      currentTransits: 'सध्याची ग्रह स्थिती (निरयण लाहिरी)',
    },
    dashboardPage: {
      eyebrow: '✧ वैयक्तिक ज्योतिष दालन',
      welcomePrefix: 'नमस्कार',
      subtitle: 'तुमच्या जतन केलेल्या कुंडल्या, संवाद आणि अहवाल येथे पहा.',
      newKundli: 'नवीन कुंडली',
      newChat: 'नवीन संवाद',
      settings: 'सेटिंग्ज',
      reports: 'अहवाल',
      savedCharts: 'जतन केलेल्या कुंडल्या',
      chatSessions: 'संवाद सत्रे',
      savedReports: 'जतन केलेले अहवाल',
    },
    settingsPage: {
      title: 'प्राधान्ये आणि गोपनीयता',
      subtitle: 'तुमची भाषा, कुंडलीची पद्धत आणि स्थानिक डेटा व्यवस्थापित करा.',
      profileTitle: 'वैयक्तिक माहिती',
      fullName: 'पूर्ण नाव',
      email: 'ईमेल पत्ता (ऐच्छिक)',
      preferencesTitle: 'ज्योतिष आणि भाषा प्राधान्ये',
      chartStyle: 'पसंतीची कुंडली शैली',
      languageLabel: 'वेबसाइट आणि AI ज्योतिषाची भाषा',
      saveButton: 'प्राधान्ये जतन करा',
      savedNotice: 'प्राधान्ये यशस्वीरित्या जतन केली.',
      privacyTitle: 'डेटा आणि गोपनीयता नियंत्रण',
      clearChats: 'चॅट इतिहास पुसून टाका',
      deleteData: 'वैयक्तिक जन्म डेटा हटवा',
    },
  },

  gu: {
    nav: {
      home: 'હોમ',
      kundli: 'કુંડળી',
      chat: 'AI જ્યોતિષી',
      rashifal: 'રાશિફળ',
      compatibility: 'ગુણ મિલાન',
      predictions: 'વાર્ષિક ફળ',
      dashboard: 'ડેશબોર્ડ',
      generateKundli: 'કુંડળી બનાવો',
    },
    hero: {
      badge: 'બૃહત્ પારાશર હોરા શાસ્ત્ર • લાહિરી અયનાંશ',
      titleLine1: 'ગ્રહો અને નક્ષત્રોનું',
      titleLine2: 'સચોટ વૈદિક જ્યોતિષ',
      subtitle:
        'પારાશરી અને જૈમિની સૂત્રો પર આધારિત સ્પષ્ટ અને સીધું AI વૈદિક જ્યોતિષ વિશ્લેષણ. કોઈપણ બનાવટ વગર કુંડળી અને દશાનું સાચું ફળાદેશ.',
      ctaPrimary: 'તમારી કુંડળી બનાવો',
      ctaSecondary: 'AI જ્યોતિષી સાથે વાત કરો',
      pills: [
        'નિરયણ લાહિરી રાશિચક્ર',
        'સંપૂર્ણ ભાવ પદ્ધતિ',
        'D1–D30 વર્ગ કુંડળી',
        'સીધું અને સ્પષ્ટ ફળાદેશ',
      ],
    },
    features: {
      eyebrow: 'શાસ્ત્રીય જ્યોતિષ વિજ્ઞાન',
      title: 'વૈદિક જ્યોતિષના છ આધારસ્તંભ',
      subtitle:
        'ભારતીય વપરાશકર્તાઓ માટે — પ્રામાણિક સંસ્કૃત જ્યોતિષ સિદ્ધાંતો અને સ્પષ્ટ AI વિશ્લેષણનો સંગમ.',
      items: [
        {
          title: 'AI વૈદિક જ્યોતિષી',
          description:
            'તમારી કુંડળી, કારકિર્દી, ધન, લગ્ન અને મુશ્કેલ દશાઓ વિશે સીધા પ્રશ્નો પૂછો અને સ્પષ્ટ જવાબ મેળવો.',
        },
        {
          title: 'વ્યક્તિગત કુંડળી',
          description:
            'લાહિરી અયનાંશ, સચોટ ગ્રહ અંશ અને ઉત્તર/દક્ષિણ ભારતીય શૈલીમાં સંપૂર્ણ જન્મ કુંડળી.',
        },
        {
          title: 'નક્ષત્ર વિશ્લેષણ',
          description:
            '૨૭ નક્ષત્રો અને ચરણના સ્વામી, દેવતા, ગુણ અને કર્મ પ્રભાવનું ઊંડાણપૂર્વક વિશ્લેષણ.',
        },
        {
          title: 'વિંશોત્તરી દશા',
          description:
            'મહાદશા, અંતર્દશા અને પ્રત્યંતર્દશા સાથે ગ્રહોના ફળ મળવાનો સચોટ સમય.',
        },
        {
          title: 'કુંડળી મિલાન',
          description:
            '૩૬ ગુણોનું અષ્ટકૂટ મિલાન અને મંગળ દોષ તથા તેના નિવારણની સ્પષ્ટ તપાસ.',
        },
        {
          title: 'વાર્ષિક ભવિષ્યફળ',
          description:
            'શનિ, ગુરુ અને રાહુ-કેતુના ગોચર પર આધારિત વાર્ષિક ફળાદેશ.',
        },
      ],
    },
    rashifalSection: {
      eyebrow: 'દૈનિક ગોચર ફળ',
      title: 'દૈનિક રાશિફળ',
      subtitle: 'તમામ ૧૨ રાશિઓ માટે ચંદ્ર ગોચર પર આધારિત સીધું અને વાસ્તવિક ફળ.',
      viewAll: 'બધી ૧૨ રાશિઓ જુઓ →',
      readMore: 'સંપૂર્ણ રાશિફળ વાંચો →',
    },
    howItWorks: {
      eyebrow: 'COSMORA કેવી રીતે કાર્ય કરે છે',
      title: 'ત્રણ સરળ પગલાંમાં સચોટ વિશ્લેષણ',
      subtitle: 'લોગિન વગર તરત ઉપયોગ કરો. કોઈ ખોટી કે મીઠી-મીઠી વાતો નહીં.',
      steps: [
        {
          title: 'જન્મ વિગતો દાખલ કરો',
          description:
            'તમારી જન્મ તારીખ, ચોક્કસ સમય અને ભારતના ૬૮૦+ શહેરોમાંથી જન્મ સ્થળ પસંદ કરો.',
        },
        {
          title: 'એન્જિન કુંડળી બનાવે છે',
          description:
            'નિરયણ લગ્ન, ૯ ગ્રહો, નક્ષત્રો, વર્ગ કુંડળી (D1–D30), યોગ અને વિંશોત્તરી દશાની સચોટ ગણતરી.',
        },
        {
          title: 'સીધું અને સ્પષ્ટ ફળાદેશ મેળવો',
          description:
            'AI જ્યોતિષી પાસેથી તમારી કુંડળીની તાકાત, ખામીઓ અને મુશ્કેલ સમયનું નિષ્પક્ષ વિશ્લેષણ મેળવો.',
        },
      ],
    },
    cta: {
      title: 'તમારી વૈદિક યાત્રા શરૂ કરો',
      subtitle:
        'તરત જ જન્મ કુંડળી બનાવો, વિંશોત્તરી દશા જુઓ અને AI વૈદિક જ્યોતિષીની સલાહ લો — સાઇન-અપની જરૂર નથી.',
      primary: 'કુંડળી બનાવો',
      secondary: 'AI જ્યોતિષી સાથે વાત કરો',
    },
    footer: {
      tagline: 'પારાશરી અને જૈમિની સિદ્ધાંતો પર આધારિત અસલી વૈદિક જ્યોતિષ.',
      disclaimer:
        'COSMORA પરંપરાગત વૈદિક જ્યોતિષ માહિતી આપે છે. તે તબીબી, કાનૂની કે નાણાકીય સલાહનો વિકલ્પ નથી.',
      madeInIndia: 'ભારતમાં નિર્મિત 🇮🇳',
    },
    kundliPage: {
      eyebrow: '✧ નિરયણ લાહિરી જન્મ કુંડળી',
      title: 'વ્યક્તિગત વૈદિક કુંડળી',
      subtitle: 'લાહિરી અયનાંશ અને શાસ્ત્રીય પારાશરી નિયમો પર આધારિત ગણતરી.',
      generateAnother: 'નવી કુંડળી બનાવો',
      northIndian: 'ઉત્તર ભારતીય',
      southIndian: 'દક્ષિણ ભારતીય',
      saveToDashboard: 'ડેશબોર્ડમાં સાચવો',
      saved: 'સાચવેલ છે',
      chatAboutChart: 'આ કુંડળી વિશે વાત કરો',
      tabs: {
        chart: 'જન્મ કુંડળી',
        planets: 'ગ્રહ સ્થિતિ',
        dasha: 'વિંશોત્તરી દશા',
        nakshatras: 'નક્ષત્રો',
        yogas: 'યોગ',
        divisional: 'વર્ગ કુંડળી',
      },
    },
    birthForm: {
      title: 'જન્મ વિગતો દાખલ કરો',
      nameLabel: 'પૂરું નામ (વૈકલ્પિક)',
      namePlaceholder: 'દા.ત. આરવ પટેલ',
      dobLabel: 'જન્મ તારીખ',
      tobLabel: 'જન્મ સમય',
      placeLabel: 'જન્મ સ્થળ (શહેર / ગામ)',
      placePlaceholder: 'શહેર શોધો (દા.ત. અમદાવાદ, સુરત, વડોદરા)...',
      stateLabel: 'રાજ્ય',
      countryLabel: 'દેશ',
      accuracyLabel: 'જન્મ સમયની ચોકસાઈ',
      exact: 'ચોક્કસ',
      approximate: 'અંદાજિત',
      unknown: 'ખબર નથી',
      submit: 'કુંડળી બનાવો',
      generating: 'ગણતરી થઈ રહી છે...',
    },
    chatPage: {
      welcome:
        '🙏 નમસ્તે. હું તમારો વ્યક્તિગત વૈદિક જ્યોતિષ સહાયક છું.\n\nતમારી કુંડળી, કારકિર્દી, ધન, લગ્ન, વેપાર અથવા મુશ્કેલ દશા વિશે પૂછો. હું કોઈપણ બનાવટ કે મીઠી વાતો વગર સીધું શાસ્ત્રીય ફળાદેશ આપું છું.',
      placeholder: 'તમારો જ્યોતિષ પ્રશ્ન પૂછો...',
      send: 'મોકલો',
      newChat: 'નવી વાતચીત',
      chartLoaded: 'કુંડળી સક્રિય છે',
      noChart: 'કુંડળી લોડ કરેલી નથી',
      loadKundli: 'પહેલાં કુંડળી બનાવો',
      analysing: 'તમારી કુંડળીનું વિશ્લેષણ થઈ રહ્યું છે...',
      suggestedTitle: 'AI વૈદિક જ્યોતિષીને પૂછો',
      suggestedQuestions: [
        'મારી કુંડળી કારકિર્દી વિશે શું કહે છે?',
        'મારા લગ્ન અને દાંપત્ય જીવનનું સ્પષ્ટ વિશ્લેષણ કરો',
        'મારી હાલની મહાદશા કેવી છે — શુભ કે કષ્ટદાયક?',
        'મારા માટે કયો વ્યવસાય કે ક્ષેત્ર યોગ્ય છે?',
        'મારો સૌથી મજબૂત આર્થિક સમય ક્યારે આવશે?',
        'મારા સમગ્ર જીવનના મજબૂત અને નબળા પાસાઓ જણાવો',
        'મારી કુંડળીમાં કયા યોગ અને દોષ છે?',
        'મારે નોકરી કરવી જોઈએ કે ધંધો?',
      ],
    },
    rashifalPage: {
      eyebrow: '✧ દૈનિક ગોચર ફળ',
      title: 'તમામ ૧૨ રાશિઓનું દૈનિક રાશિફળ',
      subtitle: 'ચંદ્ર ગોચર પર આધારિત સીધું અને વાસ્તવિક ફળ — તકો અને ચેતવણી બંને.',
      overall: 'સમગ્ર દિવસ',
      career: 'કારકિર્દી',
      finance: 'નાણાં અને આવક',
      love: 'સંબંધો',
      health: 'આરોગ્ય',
      luckyNumber: 'શુભ અંક',
      luckyColor: 'શુભ રંગ',
      viewDetails: 'વિગતવાર ફળ →',
      backToAll: '← બધી ૧૨ રાશિઓ',
    },
    compatibilityPage: {
      eyebrow: '✧ અષ્ટકૂટ ગુણ મિલાન',
      title: 'કુંડળી મિલાન અને લગ્ન અનુકૂળતા',
      subtitle: '૩૬ ગુણ મિલાન અને મંગળ દોષની સ્પષ્ટ તપાસ.',
      person1: 'પ્રથમ વ્યક્તિની જન્મ વિગતો',
      person2: 'બીજી વ્યક્તિની જન્મ વિગતો',
      calculate: 'ગુણ મિલાન તપાસો',
      calculating: 'મિલાન થઈ રહ્યું છે...',
      totalScore: 'અષ્ટકૂટ ગુણ',
      mangalDosha: 'મંગળ દોષ તપાસ',
    },
    predictionsPage: {
      eyebrow: '✧ વર્ષફળ અને ગોચર',
      title: 'વાર્ષિક ગોચર ભવિષ્યફળ',
      subtitle: 'વર્તમાન ગ્રહ ગોચર અને વાર્ષિક અસર જોવા માટે તમારી ચંદ્ર રાશિ પસંદ કરો.',
      selectRashi: 'તમારી ચંદ્ર રાશિ પસંદ કરો',
      currentTransits: 'વર્તમાન ગ્રહ સ્થિતિ (નિરયણ લાહિરી)',
    },
    dashboardPage: {
      eyebrow: '✧ વ્યક્તિગત જ્યોતિષ કેન્દ્ર',
      welcomePrefix: 'નમસ્તે',
      subtitle: 'તમારી સાચવેલી કુંડળીઓ, વાતચીત અને અહેવાલો અહીં જુઓ.',
      newKundli: 'નવી કુંડળી',
      newChat: 'નવી વાતચીત',
      settings: 'સેટિંગ્સ',
      reports: 'અહેવાલો',
      savedCharts: 'સાચવેલી કુંડળીઓ',
      chatSessions: 'વાતચીત સત્રો',
      savedReports: 'સાચવેલા અહેવાલો',
    },
    settingsPage: {
      title: 'પસંદગીઓ અને ગોપનીયતા',
      subtitle: 'તમારી ભાષા, કુંડળી શૈલી અને સ્થાનિક ડેટા મેનેજ કરો.',
      profileTitle: 'વ્યક્તિગત માહિતી',
      fullName: 'પૂરું નામ',
      email: 'ઈમેલ સરનામું (વૈકલ્પિક)',
      preferencesTitle: 'જ્યોતિષ અને ભાષા પસંદગીઓ',
      chartStyle: 'પસંદગીની કુંડળી શૈલી',
      languageLabel: 'વેબસાઇટ અને AI જ્યોતિષીની ભાષા',
      saveButton: 'પસંદગીઓ સાચવો',
      savedNotice: 'પસંદગીઓ સફળતાપૂર્વક સાચવાઈ.',
      privacyTitle: 'ડેટા અને ગોપનીયતા નિયંત્રણ',
      clearChats: 'ચેટ ઇતિહાસ સાફ કરો',
      deleteData: 'વ્યક્તિગત જન્મ ડેટા કાઢી નાખો',
    },
  },
};
