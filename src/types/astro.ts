// ============================================================
// COSMORA — Vedic Astrology Types & Interfaces
// ============================================================

/** The nine Vedic grahas (planets) */
export enum Planet {
  Sun = 'Sun',
  Moon = 'Moon',
  Mars = 'Mars',
  Mercury = 'Mercury',
  Jupiter = 'Jupiter',
  Venus = 'Venus',
  Saturn = 'Saturn',
  Rahu = 'Rahu',
  Ketu = 'Ketu',
}

/** The twelve rashis (zodiac signs), 0-indexed */
export enum Rashi {
  Mesha = 0,    // Aries
  Vrishabha = 1, // Taurus
  Mithuna = 2,  // Gemini
  Karka = 3,    // Cancer
  Simha = 4,    // Leo
  Kanya = 5,    // Virgo
  Tula = 6,     // Libra
  Vrishchika = 7, // Scorpio
  Dhanu = 8,    // Sagittarius
  Makara = 9,   // Capricorn
  Kumbha = 10,  // Aquarius
  Meena = 11,   // Pisces
}

/** English names for each Rashi */
export const RASHI_ENGLISH: Record<Rashi, string> = {
  [Rashi.Mesha]: 'Aries',
  [Rashi.Vrishabha]: 'Taurus',
  [Rashi.Mithuna]: 'Gemini',
  [Rashi.Karka]: 'Cancer',
  [Rashi.Simha]: 'Leo',
  [Rashi.Kanya]: 'Virgo',
  [Rashi.Tula]: 'Libra',
  [Rashi.Vrishchika]: 'Scorpio',
  [Rashi.Dhanu]: 'Sagittarius',
  [Rashi.Makara]: 'Capricorn',
  [Rashi.Kumbha]: 'Aquarius',
  [Rashi.Meena]: 'Pisces',
};

/** The 27 Nakshatras */
export enum Nakshatra {
  Ashwini = 0,
  Bharani = 1,
  Krittika = 2,
  Rohini = 3,
  Mrigashira = 4,
  Ardra = 5,
  Punarvasu = 6,
  Pushya = 7,
  Ashlesha = 8,
  Magha = 9,
  PurvaPhalguni = 10,
  UttaraPhalguni = 11,
  Hasta = 12,
  Chitra = 13,
  Swati = 14,
  Vishakha = 15,
  Anuradha = 16,
  Jyeshtha = 17,
  Moola = 18,
  PurvaAshadha = 19,
  UttaraAshadha = 20,
  Shravana = 21,
  Dhanishtha = 22,
  Shatabhisha = 23,
  PurvaBhadrapada = 24,
  UttaraBhadrapada = 25,
  Revati = 26,
}

/** Position data for a single planet in a chart */
export interface PlanetPosition {
  planet: Planet;
  /** Sidereal longitude 0–360° */
  longitude: number;
  /** Ecliptic latitude */
  latitude: number;
  /** Daily speed in degrees/day */
  speed: number;
  /** Rashi the planet occupies */
  rashi: Rashi;
  /** Degree within the rashi (0–30) */
  rashiDegree: number;
  /** Nakshatra the planet occupies */
  nakshatra: Nakshatra;
  /** Pada (1–4) within the nakshatra */
  nakshatraPada: number;
  /** Lord of the nakshatra */
  nakshatraLord: Planet;
  /** True if planet is retrograde */
  isRetrograde: boolean;
  /** House number (1–12) the planet sits in */
  house: number;
}

/** Data for a single house (bhava) */
export interface HouseData {
  /** House number 1–12 */
  house: number;
  /** Rashi occupying this house */
  rashi: Rashi;
  /** Starting degree of the house (sidereal) */
  startDegree: number;
  /** Lord of the rashi in this house */
  lord: Planet;
}

/** Complete birth chart */
export interface BirthChart {
  /** Ascendant rashi */
  ascendant: Rashi;
  /** Exact sidereal longitude of ascendant */
  ascendantDegree: number;
  /** Nakshatra of the ascendant */
  ascendantNakshatra: Nakshatra;
  /** All nine planetary positions */
  planets: PlanetPosition[];
  /** Twelve houses */
  houses: HouseData[];
  /** Ayanamsha value used */
  ayanamsha: number;
  /** Julian Day of the birth moment */
  julianDay: number;
  /** Original birth details */
  birthDetails: BirthDetails;
}

/** User-supplied birth information */
export interface BirthDetails {
  name?: string;
  /** ISO date string YYYY-MM-DD */
  dateOfBirth: string;
  /** Time string HH:MM (24h) */
  timeOfBirth: string;
  /** Place name */
  birthPlace: string;
  /** Geographic latitude in decimal degrees */
  latitude: number;
  /** Geographic longitude in decimal degrees */
  longitude: number;
  /** IANA timezone identifier, e.g. "Asia/Kolkata" */
  timezone: string;
  /** UTC offset in fractional hours, e.g. 5.5 for IST */
  timezoneOffset: number;
  /** How precise is the birth time? */
  timeAccuracy: 'exact' | 'approximate' | 'unknown';
}

/** A Dasha period (Mahadasha, Antardasha, or Pratyantardasha) */
export interface DashaPeriod {
  /** Planet ruling this period */
  planet: Planet;
  /** Period start */
  startDate: Date;
  /** Period end */
  endDate: Date;
  /** 1 = Mahadasha, 2 = Antardasha, 3 = Pratyantardasha */
  level: number;
  /** Sub-periods within this period */
  subPeriods?: DashaPeriod[];
}

/** Result of a yoga detection */
export interface YogaResult {
  /** Sanskrit name */
  name: string;
  /** English name / translation */
  nameEnglish: string;
  /** Category: 'raja' | 'dhana' | 'pancha_mahapurusha' | 'lunar' | 'solar' | 'other' */
  type: string;
  /** Planets involved */
  planets: Planet[];
  /** Houses involved */
  houses: number[];
  /** How strong is the yoga */
  strength: 'strong' | 'moderate' | 'weak';
  /** Human-readable explanation */
  description: string;
  /** Whether the yoga is currently active */
  isActive: boolean;
}

/** A divisional chart */
export interface DivisionalChart {
  /** Division type, e.g. "D9", "D2" */
  type: string;
  /** Planetary positions re-mapped for this division */
  planets: PlanetPosition[];
}

/** Score for a single Koota in Ashtakoota matching */
export interface KootaScore {
  /** Koota name, e.g. "Varna", "Nadi" */
  koota: string;
  /** Maximum points for this koota */
  maxPoints: number;
  /** Points obtained */
  obtained: number;
  /** Description / reasoning */
  description: string;
}

/** Result of kundli compatibility matching */
export interface CompatibilityResult {
  /** Sum of all koota scores */
  totalScore: number;
  /** Maximum possible (36) */
  maxScore: number;
  /** Individual koota breakdown */
  kootaScores: KootaScore[];
  /** Mangal Dosha check for each person */
  mangalDosha: {
    person1: boolean;
    person2: boolean;
  };
  /** Overall recommendation text */
  recommendation: string;
}

/** Chart display style */
export type ChartStyle = 'north-indian' | 'south-indian';

/** Daily Rashifal result */
export interface RashifalResult {
  rashi: Rashi;
  date: string;
  overall: string;
  career: string;
  love: string;
  health: string;
  finance: string;
  luckyNumber: number;
  luckyColor: string;
  rating: number; // 1–5
}

/** Ashtakavarga result */
export interface AshtakavargaResult {
  /** Bindu count per planet (7 planets, excluding Rahu/Ketu) per rashi (12) */
  bpiPlanet: Record<string, number[]>;
  /** Sarvashtakavarga: total bindus per rashi */
  sarvashtakavarga: number[];
}
