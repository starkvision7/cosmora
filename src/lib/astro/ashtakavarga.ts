// ============================================================
// COSMORA — Ashtakavarga (Bhinna & Sarvashtakavarga)
// ============================================================

import { BirthChart, Planet, AshtakavargaResult } from '@/types/astro';

const SEVEN_PLANETS: Planet[] = [
  Planet.Sun,
  Planet.Moon,
  Planet.Mars,
  Planet.Mercury,
  Planet.Jupiter,
  Planet.Venus,
  Planet.Saturn,
];

/**
 * Classical Parashari Bhinnashtakavarga benefic house offsets (1-indexed)
 * for each planet from the 7 planets + Lagna.
 */
const BAV_RULES: Record<string, Record<string, number[]>> = {
  [Planet.Sun]: {
    [Planet.Sun]:     [1, 2, 4, 7, 8, 9, 10, 11],
    [Planet.Moon]:    [3, 6, 10, 11],
    [Planet.Mars]:    [1, 2, 4, 7, 8, 9, 10, 11],
    [Planet.Mercury]: [3, 5, 6, 9, 10, 11, 12],
    [Planet.Jupiter]: [5, 6, 9, 11],
    [Planet.Venus]:   [6, 7, 12],
    [Planet.Saturn]:  [1, 2, 4, 7, 8, 9, 10, 11],
    Lagna:            [3, 4, 6, 10, 11, 12],
  },
  [Planet.Moon]: {
    [Planet.Sun]:     [3, 6, 7, 8, 10, 11],
    [Planet.Moon]:    [1, 3, 6, 7, 10, 11],
    [Planet.Mars]:    [2, 3, 5, 6, 9, 10, 11],
    [Planet.Mercury]: [1, 3, 4, 5, 7, 8, 10, 11],
    [Planet.Jupiter]: [1, 4, 7, 8, 10, 11, 12],
    [Planet.Venus]:   [3, 4, 5, 7, 9, 10, 11],
    [Planet.Saturn]:  [3, 5, 6, 11],
    Lagna:            [3, 6, 10, 11],
  },
  [Planet.Mars]: {
    [Planet.Sun]:     [3, 5, 6, 10, 11],
    [Planet.Moon]:    [3, 6, 11],
    [Planet.Mars]:    [1, 2, 4, 7, 8, 10, 11],
    [Planet.Mercury]: [3, 5, 6, 11],
    [Planet.Jupiter]: [6, 10, 11, 12],
    [Planet.Venus]:   [6, 8, 11, 12],
    [Planet.Saturn]:  [1, 4, 7, 8, 9, 10, 11],
    Lagna:            [1, 3, 6, 10, 11],
  },
  [Planet.Mercury]: {
    [Planet.Sun]:     [5, 6, 9, 11, 12],
    [Planet.Moon]:    [2, 4, 6, 8, 10, 11],
    [Planet.Mars]:    [1, 2, 4, 7, 8, 9, 10, 11],
    [Planet.Mercury]: [1, 3, 5, 6, 9, 10, 11, 12],
    [Planet.Jupiter]: [6, 8, 11, 12],
    [Planet.Venus]:   [1, 2, 3, 4, 5, 8, 9, 11],
    [Planet.Saturn]:  [1, 2, 4, 7, 8, 9, 10, 11],
    Lagna:            [1, 2, 4, 6, 8, 10, 11],
  },
  [Planet.Jupiter]: {
    [Planet.Sun]:     [1, 2, 3, 4, 7, 8, 9, 10, 11],
    [Planet.Moon]:    [2, 5, 7, 9, 11],
    [Planet.Mars]:    [1, 2, 4, 7, 8, 10, 11],
    [Planet.Mercury]: [1, 2, 4, 5, 6, 9, 10, 11],
    [Planet.Jupiter]: [1, 2, 3, 4, 7, 8, 10, 11],
    [Planet.Venus]:   [2, 5, 6, 9, 10, 11],
    [Planet.Saturn]:  [3, 5, 6, 12],
    Lagna:            [1, 2, 4, 5, 6, 7, 9, 10, 11],
  },
  [Planet.Venus]: {
    [Planet.Sun]:     [8, 11, 12],
    [Planet.Moon]:    [1, 2, 3, 4, 5, 8, 9, 11, 12],
    [Planet.Mars]:    [3, 5, 6, 9, 11, 12],
    [Planet.Mercury]: [3, 5, 6, 9, 11],
    [Planet.Jupiter]: [5, 8, 9, 10, 11],
    [Planet.Venus]:   [1, 2, 3, 4, 5, 8, 9, 10, 11],
    [Planet.Saturn]:  [3, 4, 5, 8, 9, 10, 11],
    Lagna:            [1, 2, 3, 4, 5, 8, 9, 11],
  },
  [Planet.Saturn]: {
    [Planet.Sun]:     [1, 2, 4, 7, 8, 10, 11],
    [Planet.Moon]:    [3, 6, 11],
    [Planet.Mars]:    [3, 5, 6, 10, 11, 12],
    [Planet.Mercury]: [6, 8, 9, 10, 11, 12],
    [Planet.Jupiter]: [5, 6, 11, 12],
    [Planet.Venus]:   [6, 11, 12],
    [Planet.Saturn]:  [3, 5, 6, 11],
    Lagna:            [1, 3, 4, 6, 10, 11],
  },
};

/**
 * Calculate Bhinnashtakavarga (per-planet) and Sarvashtakavarga (total) bindus per rashi (0..11).
 */
export function calculateAshtakavarga(chart: BirthChart): AshtakavargaResult {
  const bpiPlanet: Record<string, number[]> = {};
  const sarvashtakavarga = new Array<number>(12).fill(0);

  // Map contributor -> rashi index (0..11)
  const contributorRashi: Record<string, number> = {
    Lagna: chart.ascendant,
  };
  for (const p of SEVEN_PLANETS) {
    const pos = chart.planets.find((item) => item.planet === p);
    if (pos) contributorRashi[p] = pos.rashi;
  }

  for (const targetPlanet of SEVEN_PLANETS) {
    const bindus = new Array<number>(12).fill(0);
    const rules = BAV_RULES[targetPlanet];

    for (const [contributor, offsets] of Object.entries(rules)) {
      const baseRashi = contributorRashi[contributor];
      if (baseRashi === undefined) continue;

      for (const offset of offsets) {
        const targetRashi = (baseRashi + offset - 1) % 12;
        bindus[targetRashi] += 1;
      }
    }

    bpiPlanet[targetPlanet] = bindus;
    for (let i = 0; i < 12; i++) {
      sarvashtakavarga[i] += bindus[i];
    }
  }

  return {
    bpiPlanet,
    sarvashtakavarga,
  };
}
