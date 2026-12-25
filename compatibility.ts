// ============================================================
// COSMORA — Kundli Matching (Ashtakoota & Mangal Dosha)
// ============================================================

import {
  BirthChart,
  CompatibilityResult,
  KootaScore,
  Planet,
} from '@/types/astro';
import {
  RASHI_DATA,
  PLANET_DATA,
  RASHI_VARNA,
  RASHI_VASHYA,
  NAKSHATRA_GANA,
  NAKSHATRA_NADI,
  YONI_ANIMAL,
  YONI_COMPAT,
  ASHTAKOOTA_MAX,
  ASHTAKOOTA_TOTAL,
} from './constants';

const VARNA_NAMES = ['Brahmin', 'Kshatriya', 'Vaishya', 'Shudra'];
const GANA_NAMES = ['Deva', 'Manushya', 'Rakshasa'];
const NADI_NAMES = ['Aadi', 'Madhya', 'Antya'];

function getPlanetaryFriendship(p1: Planet, p2: Planet): 'friend' | 'neutral' | 'enemy' {
  if (p1 === p2) return 'friend';
  const info = PLANET_DATA[p1];
  if (info.friends.includes(p2)) return 'friend';
  if (info.enemies.includes(p2)) return 'enemy';
  return 'neutral';
}

/**
 * Check Mangal Dosha: Mars in house 1, 2, 4, 7, 8, or 12 from Lagna, Moon, or Venus.
 */
function hasMangalDosha(chart: BirthChart): boolean {
  const mars = chart.planets.find((p) => p.planet === Planet.Mars);
  if (!mars) return false;

  const doshaHouses = new Set([1, 2, 4, 7, 8, 12]);
  if (doshaHouses.has(mars.house)) return true;

  const moon = chart.planets.find((p) => p.planet === Planet.Moon);
  if (moon) {
    const fromMoon = ((mars.rashi - moon.rashi + 12) % 12) + 1;
    if (doshaHouses.has(fromMoon)) return true;
  }

  const venus = chart.planets.find((p) => p.planet === Planet.Venus);
  if (venus) {
    const fromVenus = ((mars.rashi - venus.rashi + 12) % 12) + 1;
    if (doshaHouses.has(fromVenus)) return true;
  }

  return false;
}

/**
 * Calculate full Ashtakoota (36-point) Kundli compatibility between two BirthCharts.
 */
export function calculateCompatibility(
  chart1: BirthChart,
  chart2: BirthChart,
): CompatibilityResult {
  const moon1 = chart1.planets.find((p) => p.planet === Planet.Moon)!;
  const moon2 = chart2.planets.find((p) => p.planet === Planet.Moon)!;

  const r1 = moon1.rashi;
  const r2 = moon2.rashi;
  const n1 = moon1.nakshatra;
  const n2 = moon2.nakshatra;

  const kootaScores: KootaScore[] = [];

  // 1. Varna (1 pt) — chart1 = groom/partner1, chart2 = bride/partner2 (lower index = higher varna)
  const v1 = RASHI_VARNA[r1];
  const v2 = RASHI_VARNA[r2];
  const varnaPts = v1 <= v2 ? 1 : 0;
  kootaScores.push({
    koota: 'Varna',
    maxPoints: ASHTAKOOTA_MAX.Varna,
    obtained: varnaPts,
    description: `${VARNA_NAMES[v1]} & ${VARNA_NAMES[v2]} — ${varnaPts === 1 ? 'Compatible temperament and spiritual outlook.' : 'Different ego/temperament orientations.'}`,
  });

  // 2. Vashya (2 pts)
  const va1 = RASHI_VASHYA[r1];
  const va2 = RASHI_VASHYA[r2];
  const vashyaPts = va1 === va2 ? 2 : Math.abs(va1 - va2) === 1 ? 1 : 0.5;
  kootaScores.push({
    koota: 'Vashya',
    maxPoints: ASHTAKOOTA_MAX.Vashya,
    obtained: vashyaPts,
    description: vashyaPts === 2 ? 'Strong mutual attraction and natural harmony.' : 'Moderate magnetic alignment between signs.',
  });

  // 3. Tara (3 pts)
  const t1to2 = ((n2 - n1 + 27) % 27) % 9;
  const t2to1 = ((n1 - n2 + 27) % 27) % 9;
  const inauspicious = new Set([2, 4, 6]); // Vipat, Pratyari, Vadha
  const good1 = !inauspicious.has(t1to2);
  const good2 = !inauspicious.has(t2to1);
  const taraPts = good1 && good2 ? 3 : good1 || good2 ? 1.5 : 0;
  kootaScores.push({
    koota: 'Tara',
    maxPoints: ASHTAKOOTA_MAX.Tara,
    obtained: taraPts,
    description: taraPts === 3 ? 'Auspicious birth star alignment supporting mutual well-being.' : taraPts === 1.5 ? 'Partially favorable star alignment.' : 'Challenging Tara alignment; mindful communication advised.',
  });

  // 4. Yoni (4 pts)
  const y1 = YONI_ANIMAL[n1];
  const y2 = YONI_ANIMAL[n2];
  const yoniPts = YONI_COMPAT[y1][y2];
  kootaScores.push({
    koota: 'Yoni',
    maxPoints: ASHTAKOOTA_MAX.Yoni,
    obtained: yoniPts,
    description: yoniPts >= 3 ? 'High physical and instinctive compatibility.' : yoniPts === 2 ? 'Average physical and emotional rapport.' : 'Contrasting instinctive natures.',
  });

  // 5. Graha Maitri (5 pts)
  const lord1 = RASHI_DATA[r1].lord;
  const lord2 = RASHI_DATA[r2].lord;
  const rel1 = getPlanetaryFriendship(lord1, lord2);
  const rel2 = getPlanetaryFriendship(lord2, lord1);
  let maitriPts = 0;
  if (rel1 === 'friend' && rel2 === 'friend') maitriPts = 5;
  else if ((rel1 === 'friend' && rel2 === 'neutral') || (rel1 === 'neutral' && rel2 === 'friend')) maitriPts = 4;
  else if (rel1 === 'neutral' && rel2 === 'neutral') maitriPts = 3;
  else if ((rel1 === 'friend' && rel2 === 'enemy') || (rel1 === 'enemy' && rel2 === 'friend')) maitriPts = 1;
  else if ((rel1 === 'neutral' && rel2 === 'enemy') || (rel1 === 'enemy' && rel2 === 'neutral')) maitriPts = 0.5;
  else maitriPts = 0;
  kootaScores.push({
    koota: 'Graha Maitri',
    maxPoints: ASHTAKOOTA_MAX.GrahaMaitri,
    obtained: maitriPts,
    description: `Sign lords ${lord1} and ${lord2} share ${maitriPts >= 4 ? 'friendly' : maitriPts >= 2.5 ? 'neutral' : 'challenging'} mental rapport.`,
  });

  // 6. Gana (6 pts)
  const g1 = NAKSHATRA_GANA[n1];
  const g2 = NAKSHATRA_GANA[n2];
  let ganaPts = 0;
  if (g1 === g2) ganaPts = 6;
  else if ((g1 === 0 && g2 === 1) || (g1 === 1 && g2 === 0)) ganaPts = 5;
  else if (g1 === 1 && g2 === 2) ganaPts = 1;
  else ganaPts = 0;
  kootaScores.push({
    koota: 'Gana',
    maxPoints: ASHTAKOOTA_MAX.Gana,
    obtained: ganaPts,
    description: `${GANA_NAMES[g1]} & ${GANA_NAMES[g2]} — ${ganaPts >= 5 ? 'Harmonious daily temperament.' : 'Different behavioral temperaments.'}`,
  });

  // 7. Bhakoot (7 pts)
  const diff12 = ((r2 - r1 + 12) % 12) + 1;
  const inauspiciousBhakoot = new Set([2, 6, 8, 12]);
  const bhakootPts = inauspiciousBhakoot.has(diff12) ? 0 : 7;
  kootaScores.push({
    koota: 'Bhakoot',
    maxPoints: ASHTAKOOTA_MAX.Bhakoot,
    obtained: bhakootPts,
    description: bhakootPts === 7 ? 'Favorable Moon sign distance supporting prosperity and family growth.' : `Moon signs are in ${diff12}/${((14 - diff12) % 12) || 12} relation; requires emotional adjustment.`,
  });

  // 8. Nadi (8 pts)
  const nd1 = NAKSHATRA_NADI[n1];
  const nd2 = NAKSHATRA_NADI[n2];
  const nadiPts = nd1 !== nd2 ? 8 : 0;
  kootaScores.push({
    koota: 'Nadi',
    maxPoints: ASHTAKOOTA_MAX.Nadi,
    obtained: nadiPts,
    description: `${NADI_NAMES[nd1]} & ${NADI_NAMES[nd2]} — ${nadiPts === 8 ? 'Different Nadis, favorable for vitality and progeny.' : 'Same Nadi (Nadi Dosha); traditional remedies recommended.'}`,
  });

  const totalScore = kootaScores.reduce((sum, k) => sum + k.obtained, 0);
  const md1 = hasMangalDosha(chart1);
  const md2 = hasMangalDosha(chart2);

  let recommendation = '';
  if (totalScore >= 28) {
    recommendation = 'Excellent match (Uttam Milan). Strong overall compatibility across emotional, mental, and spiritual dimensions.';
  } else if (totalScore >= 18) {
    recommendation = 'Good match (Madhyam Milan). Recommended with mutual understanding and awareness of any specific doshas.';
  } else {
    recommendation = 'Below-average Ashtakoota score. Detailed synastry review of D9 Navamsa and Dasha periods is advised.';
  }

  if (md1 !== md2) {
    recommendation += ' Note: One partner has Mangal Dosha while the other does not; consult an astrologer for cancellation factors.';
  } else if (md1 && md2) {
    recommendation += ' Both partners have Mangal Dosha, which naturally balances the Mars energy.';
  }

  return {
    totalScore,
    maxScore: ASHTAKOOTA_TOTAL,
    kootaScores,
    mangalDosha: { person1: md1, person2: md2 },
    recommendation,
  };
}
