// ============================================================
// COSMORA — Vedic Yoga Identification Engine
// ============================================================

import {
  BirthChart,
  Planet,
  PlanetPosition,
  YogaResult,
} from '@/types/astro';
import { PLANET_DATA, RASHI_DATA, ASPECTS } from './constants';

const KENDRA_HOUSES = new Set([1, 4, 7, 10]);
const TRIKONA_HOUSES = new Set([1, 5, 9]);
const DUSTHANA_HOUSES = new Set([6, 8, 12]);
const NATURAL_BENEFICS = new Set([Planet.Jupiter, Planet.Venus, Planet.Mercury, Planet.Moon]);

function getPlanet(chart: BirthChart, planet: Planet): PlanetPosition | undefined {
  return chart.planets.find((p) => p.planet === planet);
}

function getHouseLord(chart: BirthChart, houseNum: number): Planet {
  const h = chart.houses.find((item) => item.house === houseNum);
  return h ? h.lord : RASHI_DATA[(chart.ascendant + houseNum - 1) % 12].lord;
}

function isExalted(p: PlanetPosition): boolean {
  return PLANET_DATA[p.planet].exaltationSign === p.rashi;
}

function isDebilitated(p: PlanetPosition): boolean {
  return PLANET_DATA[p.planet].debilitationSign === p.rashi;
}

function isOwnSign(p: PlanetPosition): boolean {
  return PLANET_DATA[p.planet].ownSigns.includes(p.rashi);
}

function assessStrength(planets: PlanetPosition[]): 'strong' | 'moderate' | 'weak' {
  let score = 0;
  for (const p of planets) {
    if (isExalted(p) || isOwnSign(p)) score += 2;
    else if (!isDebilitated(p)) score += 1;
    if (KENDRA_HOUSES.has(p.house) || TRIKONA_HOUSES.has(p.house)) score += 1;
  }
  const avg = score / Math.max(planets.length, 1);
  if (avg >= 2.2) return 'strong';
  if (avg >= 1.2) return 'moderate';
  return 'weak';
}

function doesAspect(from: PlanetPosition, targetHouse: number): boolean {
  const offsets = ASPECTS[from.planet] || [7];
  return offsets.some((off) => ((from.house - 1 + off - 1) % 12) + 1 === targetHouse);
}

function areConnected(p1: PlanetPosition, p2: PlanetPosition): boolean {
  if (p1.house === p2.house) return true; // conjunction
  if (doesAspect(p1, p2.house) && doesAspect(p2, p1.house)) return true; // mutual aspect
  return false;
}

/**
 * Scan a BirthChart for classical Vedic Yogas and return all detected YogaResults.
 */
export function identifyYogas(chart: BirthChart): YogaResult[] {
  const yogas: YogaResult[] = [];

  const sun = getPlanet(chart, Planet.Sun);
  const moon = getPlanet(chart, Planet.Moon);
  const mars = getPlanet(chart, Planet.Mars);
  const mercury = getPlanet(chart, Planet.Mercury);
  const jupiter = getPlanet(chart, Planet.Jupiter);
  const venus = getPlanet(chart, Planet.Venus);
  const saturn = getPlanet(chart, Planet.Saturn);

  // 1. Gajakesari Yoga: Jupiter in kendra (1, 4, 7, 10) from Moon
  if (jupiter && moon) {
    const diff = ((jupiter.rashi - moon.rashi + 12) % 12) + 1;
    if (KENDRA_HOUSES.has(diff)) {
      yogas.push({
        name: 'Gajakesari Yoga',
        nameEnglish: 'Elephant-Lion Yoga',
        type: 'lunar',
        planets: [Planet.Jupiter, Planet.Moon],
        houses: [jupiter.house, moon.house],
        strength: assessStrength([jupiter, moon]),
        description: `Jupiter is in house ${diff} (kendra) from the Moon, bestowing wisdom, reputation, and lasting prosperity.`,
        isActive: true,
      });
    }
  }

  // 2. Budhaditya Yoga: Sun and Mercury in the same house
  if (sun && mercury && sun.house === mercury.house) {
    yogas.push({
      name: 'Budhaditya Yoga',
      nameEnglish: 'Sun-Mercury Conjunction Yoga',
      type: 'solar',
      planets: [Planet.Sun, Planet.Mercury],
      houses: [sun.house],
      strength: assessStrength([sun, mercury]),
      description: `Sun and Mercury are conjunct in house ${sun.house}, enhancing intellect, communication, and analytical skill.`,
      isActive: true,
    });
  }

  // 3. Pancha Mahapurusha Yogas (Mars, Mercury, Jupiter, Venus, Saturn in own/exalted sign in Kendra)
  const mahapurushaCandidates: { planet: PlanetPosition | undefined; name: string; nameEn: string; desc: string }[] = [
    { planet: mars, name: 'Ruchaka Yoga', nameEn: 'Pancha Mahapurusha (Mars)', desc: 'Mars in own or exalted sign in a kendra, granting courage, leadership, and vitality.' },
    { planet: mercury, name: 'Bhadra Yoga', nameEn: 'Pancha Mahapurusha (Mercury)', desc: 'Mercury in own or exalted sign in a kendra, granting sharp intellect, eloquence, and business acumen.' },
    { planet: jupiter, name: 'Hamsa Yoga', nameEn: 'Pancha Mahapurusha (Jupiter)', desc: 'Jupiter in own or exalted sign in a kendra, granting spiritual wisdom, righteousness, and respect.' },
    { planet: venus, name: 'Malavya Yoga', nameEn: 'Pancha Mahapurusha (Venus)', desc: 'Venus in own or exalted sign in a kendra, granting artistic grace, comfort, and harmonious relationships.' },
    { planet: saturn, name: 'Sasha Yoga', nameEn: 'Pancha Mahapurusha (Saturn)', desc: 'Saturn in own or exalted sign in a kendra, granting discipline, authority, and enduring success.' },
  ];

  for (const item of mahapurushaCandidates) {
    const p = item.planet;
    if (p && KENDRA_HOUSES.has(p.house) && (isOwnSign(p) || isExalted(p))) {
      yogas.push({
        name: item.name,
        nameEnglish: item.nameEn,
        type: 'pancha_mahapurusha',
        planets: [p.planet],
        houses: [p.house],
        strength: isExalted(p) ? 'strong' : 'moderate',
        description: item.desc,
        isActive: true,
      });
    }
  }

  // 4. Neechabhanga Raja Yoga: Debilitated planet whose debilitation is cancelled
  for (const p of chart.planets) {
    if (!isDebilitated(p)) continue;
    const debSignLord = RASHI_DATA[p.rashi].lord;
    const debLordPos = getPlanet(chart, debSignLord);
    const exaltSignLord = RASHI_DATA[PLANET_DATA[p.planet].exaltationSign].lord;
    const exaltLordPos = getPlanet(chart, exaltSignLord);

    const cancelledByDebLord =
      debLordPos && (KENDRA_HOUSES.has(debLordPos.house) || (moon && KENDRA_HOUSES.has(((debLordPos.rashi - moon.rashi + 12) % 12) + 1)));
    const cancelledByExaltLord =
      exaltLordPos && (KENDRA_HOUSES.has(exaltLordPos.house) || (moon && KENDRA_HOUSES.has(((exaltLordPos.rashi - moon.rashi + 12) % 12) + 1)));

    if (cancelledByDebLord || cancelledByExaltLord) {
      yogas.push({
        name: 'Neechabhanga Raja Yoga',
        nameEnglish: 'Cancellation of Debilitation',
        type: 'raja',
        planets: [p.planet],
        houses: [p.house],
        strength: 'moderate',
        description: `${p.planet} is debilitated in ${RASHI_DATA[p.rashi].name}, but its debilitation is cancelled, turning early challenges into resilience and rise.`,
        isActive: true,
      });
    }
  }

  // 5. Viparita Raja Yoga: Lord of 6, 8, or 12 placed in 6, 8, or 12
  for (const hNum of [6, 8, 12]) {
    const lord = getHouseLord(chart, hNum);
    const lordPos = getPlanet(chart, lord);
    if (lordPos && DUSTHANA_HOUSES.has(lordPos.house)) {
      yogas.push({
        name: 'Viparita Raja Yoga',
        nameEnglish: `Reverse Greatness (${hNum}th Lord in ${lordPos.house}th)`,
        type: 'raja',
        planets: [lord],
        houses: [hNum, lordPos.house],
        strength: assessStrength([lordPos]),
        description: `Lord of dusthana house ${hNum} (${lord}) sits in house ${lordPos.house}, bringing unexpected gains through adversity.`,
        isActive: true,
      });
    }
  }

  // 6. Dhana Yoga: Lords of 2nd & 11th or 5th & 9th connected
  const lord2 = getHouseLord(chart, 2);
  const lord11 = getHouseLord(chart, 11);
  const lord5 = getHouseLord(chart, 5);
  const lord9 = getHouseLord(chart, 9);

  const p2 = getPlanet(chart, lord2);
  const p11 = getPlanet(chart, lord11);
  if (p2 && p11 && lord2 !== lord11 && areConnected(p2, p11)) {
    yogas.push({
      name: 'Dhana Yoga',
      nameEnglish: 'Wealth Yoga (2nd & 11th Lords)',
      type: 'dhana',
      planets: [lord2, lord11],
      houses: [p2.house, p11.house],
      strength: assessStrength([p2, p11]),
      description: `Lords of the 2nd (${lord2}) and 11th (${lord11}) houses are connected, supporting financial growth and asset accumulation.`,
      isActive: true,
    });
  }

  const p5 = getPlanet(chart, lord5);
  const p9 = getPlanet(chart, lord9);
  if (p5 && p9 && lord5 !== lord9 && areConnected(p5, p9)) {
    yogas.push({
      name: 'Lakshmi / Dhana Yoga',
      nameEnglish: 'Fortune & Wealth Yoga (5th & 9th Lords)',
      type: 'dhana',
      planets: [lord5, lord9],
      houses: [p5.house, p9.house],
      strength: assessStrength([p5, p9]),
      description: `Trikona lords of 5th (${lord5}) and 9th (${lord9}) are connected, conferring good fortune and prosperity.`,
      isActive: true,
    });
  }

  // 7. Raja Yoga: Kendra lord (1,4,7,10) + Trikona lord (1,5,9) connected
  const seenRajaPairs = new Set<string>();
  for (const kh of [1, 4, 7, 10]) {
    for (const th of [1, 5, 9]) {
      const kLord = getHouseLord(chart, kh);
      const tLord = getHouseLord(chart, th);
      if (kLord === tLord) continue; // Yogakaraka single planet handled via own houses
      const pairKey = [kLord, tLord].sort().join('-');
      if (seenRajaPairs.has(pairKey)) continue;

      const pk = getPlanet(chart, kLord);
      const pt = getPlanet(chart, tLord);
      if (pk && pt && areConnected(pk, pt)) {
        seenRajaPairs.add(pairKey);
        yogas.push({
          name: 'Raja Yoga',
          nameEnglish: `Royal Yoga (${kh}th & ${th}th Lords)`,
          type: 'raja',
          planets: [kLord, tLord],
          houses: [pk.house, pt.house],
          strength: assessStrength([pk, pt]),
          description: `Kendra lord ${kLord} (house ${kh}) and Trikona lord ${tLord} (house ${th}) are connected, elevating status and authority.`,
          isActive: true,
        });
      }
    }
  }

  // 8. Kemadruma Yoga: No planets (except Sun, Rahu, Ketu) in 2nd or 12th from Moon
  if (moon) {
    const house2FromMoon = (moon.house % 12) + 1;
    const house12FromMoon = ((moon.house + 10) % 12) + 1;
    const excluded = new Set([Planet.Sun, Planet.Moon, Planet.Rahu, Planet.Ketu]);
    const flanking = chart.planets.filter(
      (p) => !excluded.has(p.planet) && (p.house === house2FromMoon || p.house === house12FromMoon),
    );
    if (flanking.length === 0) {
      yogas.push({
        name: 'Kemadruma Yoga',
        nameEnglish: 'Solitary Moon Yoga',
        type: 'lunar',
        planets: [Planet.Moon],
        houses: [moon.house],
        strength: 'weak',
        description: 'No planets occupy the 2nd or 12th house from the Moon, indicating periods of emotional independence or self-reliance.',
        isActive: true,
      });
    }
  }

  // 9. Chandra-Mangal Yoga: Moon and Mars in the same house
  if (moon && mars && moon.house === mars.house) {
    yogas.push({
      name: 'Chandra-Mangal Yoga',
      nameEnglish: 'Moon-Mars Conjunction Yoga',
      type: 'lunar',
      planets: [Planet.Moon, Planet.Mars],
      houses: [moon.house],
      strength: assessStrength([moon, mars]),
      description: `Moon and Mars conjoin in house ${moon.house}, giving drive, enterprise, and financial initiative.`,
      isActive: true,
    });
  }

  // 10. Amala Yoga: Natural benefic in 10th from Lagna or Moon
  const beneficsIn10Lagna = chart.planets.filter(
    (p) => NATURAL_BENEFICS.has(p.planet) && p.house === 10,
  );
  const tenthFromMoon = moon ? ((moon.house + 8) % 12) + 1 : -1;
  const beneficsIn10Moon = moon
    ? chart.planets.filter((p) => NATURAL_BENEFICS.has(p.planet) && p.house === tenthFromMoon)
    : [];

  const amalaPlanets = Array.from(new Set([...beneficsIn10Lagna, ...beneficsIn10Moon]));
  if (amalaPlanets.length > 0) {
    yogas.push({
      name: 'Amala Yoga',
      nameEnglish: 'Spotless Reputation Yoga',
      type: 'other',
      planets: amalaPlanets.map((p) => p.planet),
      houses: Array.from(new Set(amalaPlanets.map((p) => p.house))),
      strength: assessStrength(amalaPlanets),
      description: 'Natural benefic(s) occupy the 10th house from Lagna or Moon, conferring ethical conduct and lasting fame.',
      isActive: true,
    });
  }

  return yogas;
}
