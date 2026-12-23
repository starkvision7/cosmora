/**
 * COSMORA — Chart Context Builder
 *
 * Converts a BirthChart object (from the astro engine) into a structured
 * text summary that the AI can reference when answering questions.
 */

import type { BirthChart, YogaResult } from '@/types/astro';
import type { CurrentDashaContext } from '@/types/chat';

type ChartInput = BirthChart & { yogas?: YogaResult[] };

const RASHI_NAMES = [
  'Mesha (Aries)', 'Vrishabha (Taurus)', 'Mithuna (Gemini)', 'Karka (Cancer)',
  'Simha (Leo)', 'Kanya (Virgo)', 'Tula (Libra)', 'Vrishchika (Scorpio)',
  'Dhanu (Sagittarius)', 'Makara (Capricorn)', 'Kumbha (Aquarius)', 'Meena (Pisces)',
];

const PLANET_NAMES = [
  'Sun (Surya)', 'Moon (Chandra)', 'Mars (Mangal)', 'Mercury (Budha)',
  'Jupiter (Guru)', 'Venus (Shukra)', 'Saturn (Shani)', 'Rahu', 'Ketu',
];

const NAKSHATRA_NAMES = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra',
  'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni',
  'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
  'Moola', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta',
  'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati',
];

function rashiName(index: number): string {
  return RASHI_NAMES[index] ?? `Rashi ${index}`;
}

function planetName(index: number): string {
  return PLANET_NAMES[index] ?? `Planet ${index}`;
}

function nakshatraName(index: number): string {
  return NAKSHATRA_NAMES[index] ?? `Nakshatra ${index}`;
}

function formatDegrees(deg: number): string {
  const d = Math.floor(deg);
  const m = Math.floor((deg - d) * 60);
  const s = Math.round(((deg - d) * 60 - m) * 60);
  return `${d}°${String(m).padStart(2, '0')}'${String(s).padStart(2, '0')}"`;
}

/**
 * Build a structured text summary of a birth chart for the AI prompt context.
 *
 * @param chart  A BirthChart object from the astro engine.
 * @param currentDasha  Optional current Dasha period object.
 * @returns  A human-readable, structured text block.
 */
export function buildChartContext(
  chart: ChartInput | null | undefined,
  currentDasha?: CurrentDashaContext | null
): string {
  if (!chart) return '';

  const lines: string[] = [];

  // ── Birth Details ────────────────────────────────────────────────────────
  if (chart.birthDetails) {
    const bd = chart.birthDetails;
    lines.push('### Birth Details');
    if (bd.name) lines.push(`- **Name:** ${bd.name}`);
    lines.push(`- **Date of Birth:** ${bd.dateOfBirth}`);
    lines.push(`- **Time of Birth:** ${bd.timeOfBirth}`);
    lines.push(`- **Place of Birth:** ${bd.birthPlace}`);
    lines.push(`- **Coordinates:** ${bd.latitude}°N, ${bd.longitude}°E`);
    lines.push(`- **Timezone:** ${bd.timezone} (UTC${bd.timezoneOffset >= 0 ? '+' : ''}${bd.timezoneOffset})`);
    lines.push(`- **Time Accuracy:** ${bd.timeAccuracy ?? 'unknown'}`);
    lines.push('');
  }

  // ── Ascendant ────────────────────────────────────────────────────────────
  lines.push('### Ascendant (Lagna)');
  lines.push(
    `- **Ascendant:** ${rashiName(chart.ascendant)} at ${formatDegrees(chart.ascendantDegree ?? 0)}`
  );
  if (chart.ascendantNakshatra != null) {
    lines.push(`- **Ascendant Nakshatra:** ${nakshatraName(chart.ascendantNakshatra)}`);
  }
  lines.push(`- **Ayanamsha (Lahiri):** ${formatDegrees(chart.ayanamsha ?? 0)}`);
  lines.push('');

  // ── Planetary Positions ──────────────────────────────────────────────────
  if (chart.planets && Array.isArray(chart.planets)) {
    lines.push('### Planetary Positions (Sidereal / Lahiri)');
    lines.push(
      '| Planet | Rashi | Degree | Nakshatra | Pada | House | Retrograde |'
    );
    lines.push(
      '|--------|-------|--------|-----------|------|-------|------------|'
    );

    for (const p of chart.planets) {
      const pName = typeof p.planet === 'number' ? planetName(p.planet) : String(p.planet);
      const rashi = typeof p.rashi === 'number' ? rashiName(p.rashi) : String(p.rashi);
      const nak =
        p.nakshatra != null
          ? typeof p.nakshatra === 'number'
            ? nakshatraName(p.nakshatra)
            : String(p.nakshatra)
          : '—';
      const pada = p.nakshatraPada ?? '—';
      const house = p.house != null ? String(p.house + 1) : '—';
      const retro = p.isRetrograde ? '℞ Yes' : 'No';
      const deg = formatDegrees(p.rashiDegree ?? p.longitude ?? 0);

      lines.push(`| ${pName} | ${rashi} | ${deg} | ${nak} | ${pada} | ${house} | ${retro} |`);
    }
    lines.push('');
  }

  // ── Houses ───────────────────────────────────────────────────────────────
  if (chart.houses && Array.isArray(chart.houses)) {
    lines.push('### House Cusps (Whole Sign)');
    for (let i = 0; i < chart.houses.length; i++) {
      const h = chart.houses[i];
      const rashi = typeof h.rashi === 'number' ? rashiName(h.rashi) : String(h.rashi);
      lines.push(`- **House ${i + 1}:** ${rashi}`);
    }
    lines.push('');
  }

  // ── Yogas ────────────────────────────────────────────────────────────────
  if (chart.yogas && Array.isArray(chart.yogas) && chart.yogas.length > 0) {
    lines.push('### Identified Yogas');
    for (const y of chart.yogas) {
      const strength = y.strength ? ` [${y.strength}]` : '';
      const name = y.nameEnglish ? `${y.name} (${y.nameEnglish})` : y.name;
      lines.push(`- **${name}**${strength}: ${y.description ?? ''}`);
    }
    lines.push('');
  }

  // ── Current Dasha ────────────────────────────────────────────────────────
  if (currentDasha) {
    lines.push('### Current Vimshottari Dasha');
    if (currentDasha.mahadasha) {
      const md = currentDasha.mahadasha;
      const mdPlanet =
        typeof md.planet === 'number' ? planetName(md.planet) : String(md.planet);
      lines.push(
        `- **Mahadasha:** ${mdPlanet} (${md.startDate ?? '?'} to ${md.endDate ?? '?'})`
      );
    }
    if (currentDasha.antardasha) {
      const ad = currentDasha.antardasha;
      const adPlanet =
        typeof ad.planet === 'number' ? planetName(ad.planet) : String(ad.planet);
      lines.push(
        `- **Antardasha:** ${adPlanet} (${ad.startDate ?? '?'} to ${ad.endDate ?? '?'})`
      );
    }
    if (currentDasha.pratyantardasha) {
      const pd = currentDasha.pratyantardasha;
      const pdPlanet =
        typeof pd.planet === 'number' ? planetName(pd.planet) : String(pd.planet);
      lines.push(
        `- **Pratyantardasha:** ${pdPlanet} (${pd.startDate ?? '?'} to ${pd.endDate ?? '?'})`
      );
    }
    lines.push('');
  }

  return lines.join('\n');
}
