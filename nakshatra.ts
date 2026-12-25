// ============================================================
// COSMORA — Nakshatra Analysis Module
// ============================================================

import { Nakshatra } from '@/types/astro';
import {
  NAKSHATRA_DATA,
  NakshatraInfo,
  NAKSHATRA_GANA,
  NAKSHATRA_NADI,
  YONI_ANIMAL,
  YONI_COMPAT,
} from './constants';

const NAKSHATRA_SPAN = 360 / 27; // 13.333333...°

function normalize(deg: number): number {
  let d = deg % 360;
  if (d < 0) d += 360;
  return d;
}

/**
 * Get nakshatra index, pada (1-4), and degree within nakshatra from sidereal longitude.
 */
export function getNakshatraFromLongitude(longitude: number): {
  nakshatra: Nakshatra;
  pada: number;
  degreeInNakshatra: number;
} {
  const norm = normalize(longitude);
  const index = Math.floor(norm / NAKSHATRA_SPAN);
  const degreeInNakshatra = norm - index * NAKSHATRA_SPAN;
  const padaSpan = NAKSHATRA_SPAN / 4;
  const pada = Math.min(Math.floor(degreeInNakshatra / padaSpan) + 1, 4);

  return {
    nakshatra: index as Nakshatra,
    pada,
    degreeInNakshatra,
  };
}

/**
 * Return full NakshatraInfo for a given nakshatra index (0–26).
 */
export function getNakshatraDetails(nakshatraIndex: number): NakshatraInfo {
  const idx = ((nakshatraIndex % 27) + 27) % 27;
  return NAKSHATRA_DATA[idx];
}

/**
 * Compute compatibility score (0–100) between two nakshatras using Tara, Gana, Yoni, and Nadi.
 */
export function getNakshatraCompatibility(
  nak1: number,
  nak2: number,
): {
  score: number;
  tara: string;
  ganaMatch: boolean;
  nadiMatch: boolean;
  summary: string;
} {
  const n1 = ((nak1 % 27) + 27) % 27;
  const n2 = ((nak2 % 27) + 27) % 27;

  // Tara (count from n1 to n2 mod 9)
  const taraIdx = ((n2 - n1 + 27) % 27) % 9;
  const taraNames = [
    'Janma', 'Sampat', 'Vipat', 'Kshema', 'Pratyari',
    'Sadhaka', 'Vadha', 'Mitra', 'Atimitra',
  ];
  const auspiciousTaras = new Set([1, 3, 5, 7, 8]); // Sampat, Kshema, Sadhaka, Mitra, Atimitra
  const taraScore = auspiciousTaras.has(taraIdx) ? 30 : taraIdx === 0 ? 15 : 5;

  // Gana
  const g1 = NAKSHATRA_GANA[n1];
  const g2 = NAKSHATRA_GANA[n2];
  const ganaMatch = g1 === g2;
  const ganaScore = ganaMatch ? 25 : (g1 === 0 && g2 === 1) || (g1 === 1 && g2 === 0) ? 18 : 5;

  // Yoni
  const y1 = YONI_ANIMAL[n1];
  const y2 = YONI_ANIMAL[n2];
  const yoniRaw = YONI_COMPAT[y1][y2]; // 0..4
  const yoniScore = (yoniRaw / 4) * 25;

  // Nadi (different Nadi is auspicious)
  const nadiDiff = NAKSHATRA_NADI[n1] !== NAKSHATRA_NADI[n2];
  const nadiScore = nadiDiff ? 20 : 0;

  const total = Math.round(taraScore + ganaScore + yoniScore + nadiScore);
  const summary =
    total >= 75
      ? 'Highly harmonious nakshatra pairing with strong mutual support.'
      : total >= 50
      ? 'Moderately compatible nakshatra pairing with balanced dynamics.'
      : 'Challenging nakshatra pairing; requires conscious understanding.';

  return {
    score: total,
    tara: taraNames[taraIdx],
    ganaMatch,
    nadiMatch: nadiDiff,
    summary,
  };
}

export interface NakshatraCharacteristics {
  name: string;
  deity: string;
  lord: string;
  disposition: string;
  personality: string;
  strengths: string[];
  challenges: string[];
}

const DISPOSITION_MAP: Record<number, { disposition: string; personality: string; strengths: string[]; challenges: string[] }> = {
  0:  { disposition: 'Swift (Laghu)', personality: 'Pioneering, energetic, and quick to act with natural healing instincts.', strengths: ['Initiative', 'Courage', 'Vitality'], challenges: ['Impatience', 'Impulsiveness'] },
  1:  { disposition: 'Fierce (Ugra)', personality: 'Creative, determined, and deeply transformative with strong willpower.', strengths: ['Endurance', 'Creativity', 'Loyalty'], challenges: ['Stubbornness', 'Extremes'] },
  2:  { disposition: 'Mixed (Mishra)', personality: 'Sharp, purifying, and protective with a fiery sense of purpose.', strengths: ['Clarity', 'Discipline', 'Leadership'], challenges: ['Criticism', 'Anger'] },
  3:  { disposition: 'Fixed (Dhruva)', personality: 'Artistic, nurturing, and magnetic with appreciation for beauty and stability.', strengths: ['Charm', 'Patience', 'Productivity'], challenges: ['Possessiveness', 'Materialism'] },
  4:  { disposition: 'Soft (Mridu)', personality: 'Curious, gentle, and perceptive, always seeking deeper truth.', strengths: ['Curiosity', 'Adaptability', 'Insight'], challenges: ['Restlessness', 'Indecision'] },
  5:  { disposition: 'Sharp (Tikshna)', personality: 'Analytical, intense, and resilient through storms of transformation.', strengths: ['Intellect', 'Research', 'Resilience'], challenges: ['Overthinking', 'Turbulence'] },
  6:  { disposition: 'Movable (Chara)', personality: 'Optimistic, philosophical, and generous with a gift for renewal.', strengths: ['Wisdom', 'Hospitality', 'Adaptability'], challenges: ['Over-idealism', 'Scattered focus'] },
  7:  { disposition: 'Swift (Laghu)', personality: 'Nourishing, wise, and principled with steady spiritual grounding.', strengths: ['Devotion', 'Reliability', 'Generosity'], challenges: ['Rigidity', 'Over-caution'] },
  8:  { disposition: 'Sharp (Tikshna)', personality: 'Intuitive, strategic, and perceptive with deep psychological insight.', strengths: ['Intuition', 'Strategy', 'Focus'], challenges: ['Secrecy', 'Suspicion'] },
  9:  { disposition: 'Fierce (Ugra)', personality: 'Dignified, traditional, and commanding with respect for heritage.', strengths: ['Authority', 'Honor', 'Generosity'], challenges: ['Pride', 'Dominance'] },
  10: { disposition: 'Fierce (Ugra)', personality: 'Warm, expressive, and creative with a love for celebration and harmony.', strengths: ['Charisma', 'Creativity', 'Warmth'], challenges: ['Vanity', 'Indulgence'] },
  11: { disposition: 'Fixed (Dhruva)', personality: 'Helpful, organized, and duty-bound with natural leadership.', strengths: ['Service', 'Integrity', 'Reliability'], challenges: ['Overwork', 'Self-criticism'] },
  12: { disposition: 'Swift (Laghu)', personality: 'Skillful, resourceful, and witty with mastery over craft.', strengths: ['Dexterity', 'Humor', 'Practicality'], challenges: ['Worry', 'Restlessness'] },
  13: { disposition: 'Soft (Mridu)', personality: 'Aesthetic, dynamic, and visionary with an eye for perfection.', strengths: ['Artistry', 'Precision', 'Charisma'], challenges: ['Ego', 'Perfectionism'] },
  14: { disposition: 'Movable (Chara)', personality: 'Independent, diplomatic, and adaptable like the wind.', strengths: ['Diplomacy', 'Independence', 'Flexibility'], challenges: ['Indecisiveness', 'Detachment'] },
  15: { disposition: 'Mixed (Mishra)', personality: 'Ambitious, focused, and determined to achieve high goals.', strengths: ['Determination', 'Focus', 'Courage'], challenges: ['Jealousy', 'Impatience'] },
  16: { disposition: 'Soft (Mridu)', personality: 'Devoted, cooperative, and capable of building lasting alliances.', strengths: ['Friendship', 'Loyalty', 'Organization'], challenges: ['Melancholy', 'Over-sensitivity'] },
  17: { disposition: 'Sharp (Tikshna)', personality: 'Protective, resourceful, and courageous in facing crises.', strengths: ['Bravery', 'Wisdom', 'Protection'], challenges: ['Control', 'Irritability'] },
  18: { disposition: 'Sharp (Tikshna)', personality: 'Investigative, philosophical, and driven to uncover root causes.', strengths: ['Depth', 'Truth-seeking', 'Resilience'], challenges: ['Bluntness', 'Instability'] },
  19: { disposition: 'Fierce (Ugra)', personality: 'Invincible, persuasive, and idealistic with strong convictions.', strengths: ['Conviction', 'Eloquence', 'Optimism'], challenges: ['Stubbornness', 'Overconfidence'] },
  20: { disposition: 'Fixed (Dhruva)', personality: 'Sincere, patient, and victorious through steady ethical effort.', strengths: ['Integrity', 'Perseverance', 'Humility'], challenges: ['Rigidity', 'Self-doubt'] },
  21: { disposition: 'Movable (Chara)', personality: 'Attentive, scholarly, and empathetic with a gift for listening.', strengths: ['Learning', 'Empathy', 'Counsel'], challenges: ['Sensitivity', 'Gossip'] },
  22: { disposition: 'Movable (Chara)', personality: 'Rhythmic, ambitious, and charitable with musical or organizational flair.', strengths: ['Prosperity', 'Rhythm', 'Courage'], challenges: ['Aloofness', 'Impatience'] },
  23: { disposition: 'Movable (Chara)', personality: 'Independent, mystical, and healing with a scientific or esoteric bent.', strengths: ['Healing', 'Originality', 'Insight'], challenges: ['Isolation', 'Stubbornness'] },
  24: { disposition: 'Fierce (Ugra)', personality: 'Idealistic, intense, and visionary with deep spiritual drive.', strengths: ['Vision', 'Passion', 'Wisdom'], challenges: ['Cynicism', 'Mood swings'] },
  25: { disposition: 'Fixed (Dhruva)', personality: 'Compassionate, serene, and wise with strong inner balance.', strengths: ['Compassion', 'Patience', 'Depth'], challenges: ['Withdrawal', 'Laziness'] },
  26: { disposition: 'Soft (Mridu)', personality: 'Gentle, protective, and empathetic, guiding others safely forward.', strengths: ['Kindness', 'Intuition', 'Nurturing'], challenges: ['Over-giving', 'Naivety'] },
};

/**
 * Get personality, deity, and disposition characteristics for a nakshatra.
 */
export function getNakshatraCharacteristics(nakshatraIndex: number): NakshatraCharacteristics {
  const idx = ((nakshatraIndex % 27) + 27) % 27;
  const info = NAKSHATRA_DATA[idx];
  const traits = DISPOSITION_MAP[idx];

  return {
    name: info.name,
    deity: info.deity,
    lord: info.lord,
    disposition: traits.disposition,
    personality: traits.personality,
    strengths: traits.strengths,
    challenges: traits.challenges,
  };
}
