// ============================================================
// COSMORA — Vimshottari Dasha Calculation Engine
// ============================================================

import { Planet, DashaPeriod } from '@/types/astro';
import { VIMSHOTTARI_DASHA, VIMSHOTTARI_TOTAL_YEARS, NAKSHATRA_DATA } from './constants';

const MS_PER_YEAR = 365.242199 * 24 * 60 * 60 * 1000;
const NAKSHATRA_SPAN = 360 / 27; // 13.3333333...°

/**
 * Add fractional years to a Date.
 */
function addYears(date: Date, years: number): Date {
  return new Date(date.getTime() + years * MS_PER_YEAR);
}

/**
 * Normalize angle to 0–360.
 */
function normalize(deg: number): number {
  let d = deg % 360;
  if (d < 0) d += 360;
  return d;
}

/**
 * Calculate Antardasha (level 2) and Pratyantardasha (level 3) sub-periods
 * within a given parent period.
 */
function calculateSubPeriods(
  parentPlanet: Planet,
  parentStart: Date,
  parentEnd: Date,
  level: number,
  maxLevel: number,
): DashaPeriod[] {
  const startIndex = VIMSHOTTARI_DASHA.findIndex((d) => d.planet === parentPlanet);
  const parentDurationMs = parentEnd.getTime() - parentStart.getTime();
  const subPeriods: DashaPeriod[] = [];

  let cursor = parentStart.getTime();

  for (let i = 0; i < VIMSHOTTARI_DASHA.length; i++) {
    const entry = VIMSHOTTARI_DASHA[(startIndex + i) % VIMSHOTTARI_DASHA.length];
    const subDurationMs = (parentDurationMs * entry.years) / VIMSHOTTARI_TOTAL_YEARS;
    const subStart = new Date(cursor);
    const subEnd = new Date(cursor + subDurationMs);
    cursor += subDurationMs;

    const period: DashaPeriod = {
      planet: entry.planet,
      startDate: subStart,
      endDate: subEnd,
      level,
    };

    if (level < maxLevel) {
      period.subPeriods = calculateSubPeriods(
        entry.planet,
        subStart,
        subEnd,
        level + 1,
        maxLevel,
      );
    }

    subPeriods.push(period);
  }

  return subPeriods;
}

/**
 * Calculate the full 120-year Vimshottari Dasha timeline from birth Moon longitude and birth date.
 * Includes Mahadasha (level 1), Antardasha (level 2), and Pratyantardasha (level 3).
 */
export function calculateVimshottariDasha(
  moonLongitude: number,
  birthDate: Date,
): DashaPeriod[] {
  const normLong = normalize(moonLongitude);
  const nakIndex = Math.floor(normLong / NAKSHATRA_SPAN);
  const degInNak = normLong - nakIndex * NAKSHATRA_SPAN;
  const elapsedFraction = degInNak / NAKSHATRA_SPAN;
  const remainingFraction = 1 - elapsedFraction;

  const birthLord = NAKSHATRA_DATA[nakIndex].lord;
  const startIndex = VIMSHOTTARI_DASHA.findIndex((d) => d.planet === birthLord);

  const timeline: DashaPeriod[] = [];

  // First Mahadasha: compute theoretical start date before birth so sub-periods align accurately
  const firstEntry = VIMSHOTTARI_DASHA[startIndex];
  const elapsedYears = firstEntry.years * elapsedFraction;
  const theoreticalFirstStart = addYears(birthDate, -elapsedYears);
  const firstEnd = addYears(birthDate, firstEntry.years * remainingFraction);

  const firstSubPeriods = calculateSubPeriods(
    firstEntry.planet,
    theoreticalFirstStart,
    firstEnd,
    2,
    3,
  );

  timeline.push({
    planet: firstEntry.planet,
    startDate: birthDate,
    endDate: firstEnd,
    level: 1,
    subPeriods: firstSubPeriods,
  });

  // Remaining 8 Mahadashas
  let cursorDate = firstEnd;
  for (let i = 1; i < VIMSHOTTARI_DASHA.length; i++) {
    const entry = VIMSHOTTARI_DASHA[(startIndex + i) % VIMSHOTTARI_DASHA.length];
    const endDate = addYears(cursorDate, entry.years);

    const subPeriods = calculateSubPeriods(
      entry.planet,
      cursorDate,
      endDate,
      2,
      3,
    );

    timeline.push({
      planet: entry.planet,
      startDate: cursorDate,
      endDate,
      level: 1,
      subPeriods,
    });

    cursorDate = endDate;
  }

  return timeline;
}

/**
 * Find the active Mahadasha, Antardasha, and Pratyantardasha for a given date.
 */
export function getCurrentDasha(
  dashaTimeline: DashaPeriod[],
  date: Date = new Date(),
): {
  mahadasha: DashaPeriod | null;
  antardasha: DashaPeriod | null;
  pratyantardasha: DashaPeriod | null;
} {
  const target = date.getTime();

  const findAt = (periods: DashaPeriod[] | undefined): DashaPeriod | null => {
    if (!periods) return null;
    for (const p of periods) {
      if (target >= p.startDate.getTime() && target <= p.endDate.getTime()) {
        return p;
      }
    }
    return null;
  };

  const mahadasha = findAt(dashaTimeline);
  const antardasha = findAt(mahadasha?.subPeriods);
  const pratyantardasha = findAt(antardasha?.subPeriods);

  return { mahadasha, antardasha, pratyantardasha };
}

/**
 * Format a Dasha date in Indian standard format (DD MMM YYYY).
 */
export function formatDashaDate(date: Date): string {
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  const d = date.getDate().toString().padStart(2, '0');
  const m = months[date.getMonth()];
  const y = date.getFullYear();
  return `${d} ${m} ${y}`;
}
