// ============================================================
// COSMORA — Vedic Astrology Constants
// ============================================================

import { Planet, Rashi } from '@/types/astro';

// ----- RASHI (Sign) DATA -----
export interface RashiInfo {
  name: string;
  nameEn: string;
  lord: Planet;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  quality: 'Cardinal' | 'Fixed' | 'Mutable';
  startDegree: number;
  endDegree: number;
  symbol: string;
}

export const RASHI_DATA: RashiInfo[] = [
  { name: 'Mesha',      nameEn: 'Aries',       lord: Planet.Mars,    element: 'Fire',  quality: 'Cardinal', startDegree: 0,   endDegree: 30,  symbol: '♈' },
  { name: 'Vrishabha',  nameEn: 'Taurus',      lord: Planet.Venus,   element: 'Earth', quality: 'Fixed',    startDegree: 30,  endDegree: 60,  symbol: '♉' },
  { name: 'Mithuna',    nameEn: 'Gemini',      lord: Planet.Mercury, element: 'Air',   quality: 'Mutable',  startDegree: 60,  endDegree: 90,  symbol: '♊' },
  { name: 'Karka',      nameEn: 'Cancer',      lord: Planet.Moon,    element: 'Water', quality: 'Cardinal', startDegree: 90,  endDegree: 120, symbol: '♋' },
  { name: 'Simha',      nameEn: 'Leo',         lord: Planet.Sun,     element: 'Fire',  quality: 'Fixed',    startDegree: 120, endDegree: 150, symbol: '♌' },
  { name: 'Kanya',      nameEn: 'Virgo',       lord: Planet.Mercury, element: 'Earth', quality: 'Mutable',  startDegree: 150, endDegree: 180, symbol: '♍' },
  { name: 'Tula',       nameEn: 'Libra',       lord: Planet.Venus,   element: 'Air',   quality: 'Cardinal', startDegree: 180, endDegree: 210, symbol: '♎' },
  { name: 'Vrishchika', nameEn: 'Scorpio',     lord: Planet.Mars,    element: 'Water', quality: 'Fixed',    startDegree: 210, endDegree: 240, symbol: '♏' },
  { name: 'Dhanu',      nameEn: 'Sagittarius', lord: Planet.Jupiter, element: 'Fire',  quality: 'Mutable',  startDegree: 240, endDegree: 270, symbol: '♐' },
  { name: 'Makara',     nameEn: 'Capricorn',   lord: Planet.Saturn,  element: 'Earth', quality: 'Cardinal', startDegree: 270, endDegree: 300, symbol: '♑' },
  { name: 'Kumbha',     nameEn: 'Aquarius',    lord: Planet.Saturn,  element: 'Air',   quality: 'Fixed',    startDegree: 300, endDegree: 330, symbol: '♒' },
  { name: 'Meena',      nameEn: 'Pisces',      lord: Planet.Jupiter, element: 'Water', quality: 'Mutable',  startDegree: 330, endDegree: 360, symbol: '♓' },
];

// ----- NAKSHATRA DATA -----
export interface NakshatraInfo {
  name: string;
  lord: Planet;
  deity: string;
  startDegree: number;
  endDegree: number;
  pada: [number, number, number, number, number, number, number, number]; // [p1Start, p1End, p2Start, p2End, p3Start, p3End, p4Start, p4End]
  animal: string;
  guna: 'Sattva' | 'Rajas' | 'Tamas';
  gender: 'Male' | 'Female';
  syllables: string[];
}

function nakshatraPada(startDeg: number): [number, number, number, number, number, number, number, number] {
  const span = 13 + 1 / 3; // 13°20'
  const padaSpan = span / 4;  // 3°20'
  return [
    startDeg,
    startDeg + padaSpan,
    startDeg + padaSpan,
    startDeg + 2 * padaSpan,
    startDeg + 2 * padaSpan,
    startDeg + 3 * padaSpan,
    startDeg + 3 * padaSpan,
    startDeg + 4 * padaSpan,
  ];
}

export const NAKSHATRA_DATA: NakshatraInfo[] = [
  { name: 'Ashwini',           lord: Planet.Ketu,    deity: 'Ashwini Kumaras', startDegree: 0,          endDegree: 13.3333,   pada: nakshatraPada(0),          animal: 'Horse',    guna: 'Sattva', gender: 'Male',   syllables: ['Chu', 'Che', 'Cho', 'La'] },
  { name: 'Bharani',           lord: Planet.Venus,   deity: 'Yama',            startDegree: 13.3333,    endDegree: 26.6667,   pada: nakshatraPada(13.3333),    animal: 'Elephant', guna: 'Rajas',  gender: 'Female', syllables: ['Li', 'Lu', 'Le', 'Lo'] },
  { name: 'Krittika',          lord: Planet.Sun,     deity: 'Agni',            startDegree: 26.6667,    endDegree: 40,        pada: nakshatraPada(26.6667),    animal: 'Goat',     guna: 'Sattva', gender: 'Female', syllables: ['A', 'Ee', 'U', 'Ea'] },
  { name: 'Rohini',            lord: Planet.Moon,    deity: 'Brahma',          startDegree: 40,         endDegree: 53.3333,   pada: nakshatraPada(40),         animal: 'Serpent',  guna: 'Rajas',  gender: 'Male',   syllables: ['O', 'Va', 'Vi', 'Vu'] },
  { name: 'Mrigashira',        lord: Planet.Mars,    deity: 'Soma',            startDegree: 53.3333,    endDegree: 66.6667,   pada: nakshatraPada(53.3333),    animal: 'Serpent',  guna: 'Tamas',  gender: 'Female', syllables: ['Ve', 'Vo', 'Ka', 'Ki'] },
  { name: 'Ardra',             lord: Planet.Rahu,    deity: 'Rudra',           startDegree: 66.6667,    endDegree: 80,        pada: nakshatraPada(66.6667),    animal: 'Dog',      guna: 'Sattva', gender: 'Female', syllables: ['Ku', 'Gha', 'Ng', 'Chha'] },
  { name: 'Punarvasu',         lord: Planet.Jupiter, deity: 'Aditi',           startDegree: 80,         endDegree: 93.3333,   pada: nakshatraPada(80),         animal: 'Cat',      guna: 'Rajas',  gender: 'Male',   syllables: ['Ke', 'Ko', 'Ha', 'Hi'] },
  { name: 'Pushya',            lord: Planet.Saturn,  deity: 'Brihaspati',      startDegree: 93.3333,    endDegree: 106.6667,  pada: nakshatraPada(93.3333),    animal: 'Goat',     guna: 'Tamas',  gender: 'Male',   syllables: ['Hu', 'He', 'Ho', 'Da'] },
  { name: 'Ashlesha',          lord: Planet.Mercury, deity: 'Sarpa',           startDegree: 106.6667,   endDegree: 120,       pada: nakshatraPada(106.6667),   animal: 'Cat',      guna: 'Sattva', gender: 'Female', syllables: ['Di', 'Du', 'De', 'Do'] },
  { name: 'Magha',             lord: Planet.Ketu,    deity: 'Pitrs',           startDegree: 120,        endDegree: 133.3333,  pada: nakshatraPada(120),        animal: 'Rat',      guna: 'Rajas',  gender: 'Male',   syllables: ['Ma', 'Mi', 'Mu', 'Me'] },
  { name: 'Purva Phalguni',    lord: Planet.Venus,   deity: 'Bhaga',           startDegree: 133.3333,   endDegree: 146.6667,  pada: nakshatraPada(133.3333),   animal: 'Rat',      guna: 'Tamas',  gender: 'Female', syllables: ['Mo', 'Ta', 'Ti', 'Tu'] },
  { name: 'Uttara Phalguni',   lord: Planet.Sun,     deity: 'Aryaman',         startDegree: 146.6667,   endDegree: 160,       pada: nakshatraPada(146.6667),   animal: 'Cow',      guna: 'Sattva', gender: 'Male',   syllables: ['Te', 'To', 'Pa', 'Pi'] },
  { name: 'Hasta',             lord: Planet.Moon,    deity: 'Savitar',         startDegree: 160,        endDegree: 173.3333,  pada: nakshatraPada(160),        animal: 'Buffalo',  guna: 'Rajas',  gender: 'Male',   syllables: ['Pu', 'Sha', 'Na', 'Tha'] },
  { name: 'Chitra',            lord: Planet.Mars,    deity: 'Tvashtar',        startDegree: 173.3333,   endDegree: 186.6667,  pada: nakshatraPada(173.3333),   animal: 'Tiger',    guna: 'Tamas',  gender: 'Female', syllables: ['Pe', 'Po', 'Ra', 'Ri'] },
  { name: 'Swati',             lord: Planet.Rahu,    deity: 'Vayu',            startDegree: 186.6667,   endDegree: 200,       pada: nakshatraPada(186.6667),   animal: 'Buffalo',  guna: 'Sattva', gender: 'Female', syllables: ['Ru', 'Re', 'Ro', 'Taa'] },
  { name: 'Vishakha',          lord: Planet.Jupiter, deity: 'Indra-Agni',      startDegree: 200,        endDegree: 213.3333,  pada: nakshatraPada(200),        animal: 'Tiger',    guna: 'Rajas',  gender: 'Male',   syllables: ['Ti', 'Tu', 'Te', 'To'] },
  { name: 'Anuradha',          lord: Planet.Saturn,  deity: 'Mitra',           startDegree: 213.3333,   endDegree: 226.6667,  pada: nakshatraPada(213.3333),   animal: 'Hare',     guna: 'Tamas',  gender: 'Male',   syllables: ['Na', 'Ni', 'Nu', 'Ne'] },
  { name: 'Jyeshtha',          lord: Planet.Mercury, deity: 'Indra',           startDegree: 226.6667,   endDegree: 240,       pada: nakshatraPada(226.6667),   animal: 'Hare',     guna: 'Sattva', gender: 'Female', syllables: ['No', 'Ya', 'Yi', 'Yu'] },
  { name: 'Moola',             lord: Planet.Ketu,    deity: 'Nirrti',          startDegree: 240,        endDegree: 253.3333,  pada: nakshatraPada(240),        animal: 'Dog',      guna: 'Rajas',  gender: 'Female', syllables: ['Ye', 'Yo', 'Bha', 'Bhi'] },
  { name: 'Purva Ashadha',     lord: Planet.Venus,   deity: 'Apas',            startDegree: 253.3333,   endDegree: 266.6667,  pada: nakshatraPada(253.3333),   animal: 'Monkey',   guna: 'Tamas',  gender: 'Female', syllables: ['Bhu', 'Dha', 'Pha', 'Dha'] },
  { name: 'Uttara Ashadha',    lord: Planet.Sun,     deity: 'Vishvadevas',     startDegree: 266.6667,   endDegree: 280,       pada: nakshatraPada(266.6667),   animal: 'Mongoose', guna: 'Sattva', gender: 'Male',   syllables: ['Be', 'Bo', 'Ja', 'Ji'] },
  { name: 'Shravana',          lord: Planet.Moon,    deity: 'Vishnu',          startDegree: 280,        endDegree: 293.3333,  pada: nakshatraPada(280),        animal: 'Monkey',   guna: 'Rajas',  gender: 'Male',   syllables: ['Ju', 'Je', 'Jo', 'Gha'] },
  { name: 'Dhanishtha',        lord: Planet.Mars,    deity: 'Vasus',           startDegree: 293.3333,   endDegree: 306.6667,  pada: nakshatraPada(293.3333),   animal: 'Lion',     guna: 'Tamas',  gender: 'Female', syllables: ['Ga', 'Gi', 'Gu', 'Ge'] },
  { name: 'Shatabhisha',       lord: Planet.Rahu,    deity: 'Varuna',          startDegree: 306.6667,   endDegree: 320,       pada: nakshatraPada(306.6667),   animal: 'Horse',    guna: 'Sattva', gender: 'Female', syllables: ['Go', 'Sa', 'Si', 'Su'] },
  { name: 'Purva Bhadrapada',  lord: Planet.Jupiter, deity: 'Aja Ekapada',     startDegree: 320,        endDegree: 333.3333,  pada: nakshatraPada(320),        animal: 'Lion',     guna: 'Rajas',  gender: 'Male',   syllables: ['Se', 'So', 'Da', 'Di'] },
  { name: 'Uttara Bhadrapada', lord: Planet.Saturn,  deity: 'Ahir Budhnya',    startDegree: 333.3333,   endDegree: 346.6667,  pada: nakshatraPada(333.3333),   animal: 'Cow',      guna: 'Tamas',  gender: 'Male',   syllables: ['Du', 'Tha', 'Jha', 'Da'] },
  { name: 'Revati',            lord: Planet.Mercury, deity: 'Pushan',          startDegree: 346.6667,   endDegree: 360,       pada: nakshatraPada(346.6667),   animal: 'Elephant', guna: 'Sattva', gender: 'Female', syllables: ['De', 'Do', 'Cha', 'Chi'] },
];

// ----- PLANET DATA -----
export interface PlanetInfo {
  name: string;
  nameEn: string;
  exaltationSign: Rashi;
  exaltationDegree: number;
  debilitationSign: Rashi;
  debilitationDegree: number;
  moolatrikonaSign: Rashi;
  moolatrikonaDegrees: [number, number]; // [from, to] within the sign
  ownSigns: Rashi[];
  friends: Planet[];
  enemies: Planet[];
  neutrals: Planet[];
}

export const PLANET_DATA: Record<Planet, PlanetInfo> = {
  [Planet.Sun]: {
    name: 'Surya', nameEn: 'Sun',
    exaltationSign: Rashi.Mesha, exaltationDegree: 10,
    debilitationSign: Rashi.Tula, debilitationDegree: 10,
    moolatrikonaSign: Rashi.Simha, moolatrikonaDegrees: [0, 20],
    ownSigns: [Rashi.Simha],
    friends: [Planet.Moon, Planet.Mars, Planet.Jupiter],
    enemies: [Planet.Venus, Planet.Saturn],
    neutrals: [Planet.Mercury],
  },
  [Planet.Moon]: {
    name: 'Chandra', nameEn: 'Moon',
    exaltationSign: Rashi.Vrishabha, exaltationDegree: 3,
    debilitationSign: Rashi.Vrishchika, debilitationDegree: 3,
    moolatrikonaSign: Rashi.Vrishabha, moolatrikonaDegrees: [4, 30],
    ownSigns: [Rashi.Karka],
    friends: [Planet.Sun, Planet.Mercury],
    enemies: [],
    neutrals: [Planet.Mars, Planet.Jupiter, Planet.Venus, Planet.Saturn],
  },
  [Planet.Mars]: {
    name: 'Mangal', nameEn: 'Mars',
    exaltationSign: Rashi.Makara, exaltationDegree: 28,
    debilitationSign: Rashi.Karka, debilitationDegree: 28,
    moolatrikonaSign: Rashi.Mesha, moolatrikonaDegrees: [0, 12],
    ownSigns: [Rashi.Mesha, Rashi.Vrishchika],
    friends: [Planet.Sun, Planet.Moon, Planet.Jupiter],
    enemies: [Planet.Mercury],
    neutrals: [Planet.Venus, Planet.Saturn],
  },
  [Planet.Mercury]: {
    name: 'Budha', nameEn: 'Mercury',
    exaltationSign: Rashi.Kanya, exaltationDegree: 15,
    debilitationSign: Rashi.Meena, debilitationDegree: 15,
    moolatrikonaSign: Rashi.Kanya, moolatrikonaDegrees: [16, 20],
    ownSigns: [Rashi.Mithuna, Rashi.Kanya],
    friends: [Planet.Sun, Planet.Venus],
    enemies: [Planet.Moon],
    neutrals: [Planet.Mars, Planet.Jupiter, Planet.Saturn],
  },
  [Planet.Jupiter]: {
    name: 'Guru', nameEn: 'Jupiter',
    exaltationSign: Rashi.Karka, exaltationDegree: 5,
    debilitationSign: Rashi.Makara, debilitationDegree: 5,
    moolatrikonaSign: Rashi.Dhanu, moolatrikonaDegrees: [0, 10],
    ownSigns: [Rashi.Dhanu, Rashi.Meena],
    friends: [Planet.Sun, Planet.Moon, Planet.Mars],
    enemies: [Planet.Mercury, Planet.Venus],
    neutrals: [Planet.Saturn],
  },
  [Planet.Venus]: {
    name: 'Shukra', nameEn: 'Venus',
    exaltationSign: Rashi.Meena, exaltationDegree: 27,
    debilitationSign: Rashi.Kanya, debilitationDegree: 27,
    moolatrikonaSign: Rashi.Tula, moolatrikonaDegrees: [0, 15],
    ownSigns: [Rashi.Vrishabha, Rashi.Tula],
    friends: [Planet.Mercury, Planet.Saturn],
    enemies: [Planet.Sun, Planet.Moon],
    neutrals: [Planet.Mars, Planet.Jupiter],
  },
  [Planet.Saturn]: {
    name: 'Shani', nameEn: 'Saturn',
    exaltationSign: Rashi.Tula, exaltationDegree: 20,
    debilitationSign: Rashi.Mesha, debilitationDegree: 20,
    moolatrikonaSign: Rashi.Kumbha, moolatrikonaDegrees: [0, 20],
    ownSigns: [Rashi.Makara, Rashi.Kumbha],
    friends: [Planet.Mercury, Planet.Venus],
    enemies: [Planet.Sun, Planet.Moon, Planet.Mars],
    neutrals: [Planet.Jupiter],
  },
  [Planet.Rahu]: {
    name: 'Rahu', nameEn: 'Rahu (North Node)',
    exaltationSign: Rashi.Vrishabha, exaltationDegree: 20,
    debilitationSign: Rashi.Vrishchika, debilitationDegree: 20,
    moolatrikonaSign: Rashi.Mithuna, moolatrikonaDegrees: [0, 20],
    ownSigns: [Rashi.Kumbha],
    friends: [Planet.Mercury, Planet.Venus, Planet.Saturn],
    enemies: [Planet.Sun, Planet.Moon, Planet.Mars],
    neutrals: [Planet.Jupiter],
  },
  [Planet.Ketu]: {
    name: 'Ketu', nameEn: 'Ketu (South Node)',
    exaltationSign: Rashi.Vrishchika, exaltationDegree: 20,
    debilitationSign: Rashi.Vrishabha, debilitationDegree: 20,
    moolatrikonaSign: Rashi.Dhanu, moolatrikonaDegrees: [0, 20],
    ownSigns: [Rashi.Vrishchika],
    friends: [Planet.Mars, Planet.Jupiter],
    enemies: [Planet.Sun, Planet.Moon],
    neutrals: [Planet.Mercury, Planet.Venus, Planet.Saturn],
  },
};

// ----- VIMSHOTTARI DASHA -----
export interface DashaEntry {
  planet: Planet;
  years: number;
}

export const VIMSHOTTARI_DASHA: DashaEntry[] = [
  { planet: Planet.Ketu,    years: 7 },
  { planet: Planet.Venus,   years: 20 },
  { planet: Planet.Sun,     years: 6 },
  { planet: Planet.Moon,    years: 10 },
  { planet: Planet.Mars,    years: 7 },
  { planet: Planet.Rahu,    years: 18 },
  { planet: Planet.Jupiter, years: 16 },
  { planet: Planet.Saturn,  years: 19 },
  { planet: Planet.Mercury, years: 17 },
];

export const VIMSHOTTARI_TOTAL_YEARS = 120;

// ----- ASHTAKOOTA MAX POINTS -----
export const ASHTAKOOTA_MAX: Record<string, number> = {
  Varna: 1,
  Vashya: 2,
  Tara: 3,
  Yoni: 4,
  GrahaMaitri: 5,
  Gana: 6,
  Bhakoot: 7,
  Nadi: 8,
};

export const ASHTAKOOTA_TOTAL = 36;

// ----- PARASHARI ASPECTS -----
// Key = planet, value = array of house offsets (from the planet) that it aspects
export const ASPECTS: Record<Planet, number[]> = {
  [Planet.Sun]:     [7],
  [Planet.Moon]:    [7],
  [Planet.Mars]:    [4, 7, 8],
  [Planet.Mercury]: [7],
  [Planet.Jupiter]: [5, 7, 9],
  [Planet.Venus]:   [7],
  [Planet.Saturn]:  [3, 7, 10],
  [Planet.Rahu]:    [5, 7, 9],
  [Planet.Ketu]:    [5, 7, 9],
};

// ----- CHARA KARAKA NAMES -----
export const KARAKA_NAMES = [
  'Atmakaraka',       // Self
  'Amatyakaraka',     // Career / Minister
  'Bhratrukaraka',    // Siblings
  'Matrukaraka',      // Mother
  'Putrakaraka',      // Children
  'Gnatikaraka',      // Relatives / Enemies
  'Darakaraka',       // Spouse
] as const;

// ----- YOGA DEFINITIONS -----
export interface YogaDefinition {
  name: string;
  nameEn: string;
  type: string;
  condition: string;
}

export const YOGA_DEFINITIONS: YogaDefinition[] = [
  { name: 'Gajakesari', nameEn: 'Elephant-Lion Yoga', type: 'lunar', condition: 'Jupiter in kendra (1,4,7,10) from Moon' },
  { name: 'Budhaditya', nameEn: 'Sun-Mercury Conjunction', type: 'solar', condition: 'Sun and Mercury in the same house' },
  { name: 'Hamsa', nameEn: 'Swan Yoga', type: 'pancha_mahapurusha', condition: 'Jupiter in own/exalted sign in a kendra from lagna' },
  { name: 'Malavya', nameEn: 'Malavya Yoga', type: 'pancha_mahapurusha', condition: 'Venus in own/exalted sign in a kendra from lagna' },
  { name: 'Sasha', nameEn: 'Sasha Yoga', type: 'pancha_mahapurusha', condition: 'Saturn in own/exalted sign in a kendra from lagna' },
  { name: 'Ruchaka', nameEn: 'Ruchaka Yoga', type: 'pancha_mahapurusha', condition: 'Mars in own/exalted sign in a kendra from lagna' },
  { name: 'Bhadra', nameEn: 'Bhadra Yoga', type: 'pancha_mahapurusha', condition: 'Mercury in own/exalted sign in a kendra from lagna' },
  { name: 'Neechabhanga Raja Yoga', nameEn: 'Cancellation of Debilitation', type: 'raja', condition: 'Debilitated planet whose debilitation is cancelled by specific rules' },
  { name: 'Viparita Raja Yoga', nameEn: 'Reverse Greatness Yoga', type: 'raja', condition: 'Lord of 6th, 8th, or 12th house placed in another of 6th, 8th, 12th' },
  { name: 'Dhana Yoga', nameEn: 'Wealth Yoga', type: 'dhana', condition: 'Lords of 2nd and 11th houses in mutual kendra or trikona, or lords of 5th and 9th connected' },
  { name: 'Raja Yoga', nameEn: 'Royal Yoga', type: 'raja', condition: 'Lord of a kendra and lord of a trikona in conjunction or mutual aspect' },
  { name: 'Kemadruma', nameEn: 'No Support Yoga', type: 'lunar', condition: 'No planets in 2nd or 12th from Moon (excluding Sun, Rahu, Ketu)' },
  { name: 'Chandra-Mangal Yoga', nameEn: 'Moon-Mars Yoga', type: 'lunar', condition: 'Moon and Mars in conjunction (same house)' },
  { name: 'Amala Yoga', nameEn: 'Spotless Yoga', type: 'other', condition: 'Natural benefic (Jupiter, Venus, Mercury, Moon) in 10th house from lagna or Moon' },
];

// ----- RASHI VARNA (for Ashtakoota) -----
// 0=Brahmin, 1=Kshatriya, 2=Vaishya, 3=Shudra
export const RASHI_VARNA: number[] = [
  1, // Mesha - Kshatriya
  2, // Vrishabha - Vaishya
  3, // Mithuna - Shudra
  0, // Karka - Brahmin
  1, // Simha - Kshatriya
  2, // Kanya - Vaishya
  3, // Tula - Shudra
  0, // Vrishchika - Brahmin
  1, // Dhanu - Kshatriya
  2, // Makara - Vaishya
  3, // Kumbha - Shudra
  0, // Meena - Brahmin
];

// ----- RASHI VASHYA (for Ashtakoota) -----
// 0=Chatushpada, 1=Manava, 2=Jalachara, 3=Vanachara, 4=Keeta
export const RASHI_VASHYA: number[] = [
  0, // Mesha - Chatushpada
  0, // Vrishabha - Chatushpada
  1, // Mithuna - Manava
  2, // Karka - Jalachara
  3, // Simha - Vanachara
  1, // Kanya - Manava
  1, // Tula - Manava
  4, // Vrishchika - Keeta
  0, // Dhanu (first half Manava, simplify)
  2, // Makara (Jalachara)
  1, // Kumbha - Manava
  2, // Meena - Jalachara
];

// ----- NAKSHATRA GANA (for Ashtakoota) -----
// 0=Deva, 1=Manushya, 2=Rakshasa
export const NAKSHATRA_GANA: number[] = [
  0, // Ashwini - Deva
  1, // Bharani - Manushya
  2, // Krittika - Rakshasa
  1, // Rohini - Manushya
  0, // Mrigashira - Deva
  1, // Ardra - Manushya
  0, // Punarvasu - Deva
  0, // Pushya - Deva
  2, // Ashlesha - Rakshasa
  2, // Magha - Rakshasa
  1, // Purva Phalguni - Manushya
  1, // Uttara Phalguni - Manushya
  0, // Hasta - Deva
  2, // Chitra - Rakshasa
  0, // Swati - Deva
  2, // Vishakha - Rakshasa
  0, // Anuradha - Deva
  2, // Jyeshtha - Rakshasa
  2, // Moola - Rakshasa
  1, // Purva Ashadha - Manushya
  1, // Uttara Ashadha - Manushya
  0, // Shravana - Deva
  2, // Dhanishtha - Rakshasa
  2, // Shatabhisha - Rakshasa
  1, // Purva Bhadrapada - Manushya
  1, // Uttara Bhadrapada - Manushya
  0, // Revati - Deva
];

// ----- NAKSHATRA NADI (for Ashtakoota) -----
// 0=Aadi, 1=Madhya, 2=Antya
export const NAKSHATRA_NADI: number[] = [
  0, 1, 2, 2, 1, 0, 0, 1, 2, // Ashwini..Ashlesha
  0, 1, 2, 2, 1, 0, 0, 1, 2, // Magha..Jyeshtha
  0, 1, 2, 2, 1, 0, 0, 1, 2, // Moola..Revati
];

// ----- YONI ANIMALS (for Ashtakoota) -----
// Each nakshatra has a yoni animal (0–13)
export const YONI_ANIMAL: number[] = [
  0, 1, 2, 3, 3, 4, 5, 2, 5, // Horse, Elephant, Goat, Serpent, Serpent, Dog, Cat, Goat, Cat
  6, 6, 7, 8, 9, 8, 9, 10, 10, // Rat, Rat, Cow, Buffalo, Tiger, Buffalo, Tiger, Hare, Hare
  4, 11, 12, 11, 13, 0, 13, 7, 1, // Dog, Monkey, Mongoose, Monkey, Lion, Horse, Lion, Cow, Elephant
];

// Yoni compatibility matrix (14x14) — 4=best, 0=worst
export const YONI_COMPAT: number[][] = [
  //Horse Ele  Goat Serp Dog  Cat  Rat  Cow  Buff Tiger Hare Monk Mong Lion
  [4, 2, 2, 3, 2, 2, 2, 1, 1, 1, 2, 3, 2, 1], // Horse
  [2, 4, 3, 3, 2, 2, 2, 2, 3, 1, 2, 3, 2, 0], // Elephant
  [2, 3, 4, 2, 2, 2, 1, 3, 3, 1, 2, 2, 2, 1], // Goat
  [3, 3, 2, 4, 2, 1, 1, 1, 1, 2, 2, 2, 0, 2], // Serpent
  [2, 2, 2, 2, 4, 2, 2, 2, 2, 1, 1, 2, 1, 1], // Dog
  [2, 2, 2, 1, 2, 4, 0, 2, 2, 1, 2, 2, 2, 1], // Cat
  [2, 2, 1, 1, 2, 0, 4, 2, 2, 1, 2, 2, 1, 2], // Rat
  [1, 2, 3, 1, 2, 2, 2, 4, 3, 1, 2, 2, 2, 1], // Cow
  [1, 3, 3, 1, 2, 2, 2, 3, 4, 1, 2, 2, 2, 1], // Buffalo
  [1, 1, 1, 2, 1, 1, 1, 1, 1, 4, 1, 1, 2, 1], // Tiger
  [2, 2, 2, 2, 1, 2, 2, 2, 2, 1, 4, 2, 2, 1], // Hare
  [3, 3, 2, 2, 2, 2, 2, 2, 2, 1, 2, 4, 3, 2], // Monkey
  [2, 2, 2, 0, 1, 2, 1, 2, 2, 2, 2, 3, 4, 1], // Mongoose
  [1, 0, 1, 2, 1, 1, 2, 1, 1, 1, 1, 2, 1, 4], // Lion
];
