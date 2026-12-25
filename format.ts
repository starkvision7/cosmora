/**
 * Formatting utilities for the COSMORA app.
 */

/** Format an amount in Indian Rupees (₹1,23,456) */
export function formatINR(amount: number): string {
  const formatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
  return formatted;
}

/** Truncate text to a maximum length, appending ellipsis if truncated */
export function truncateText(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trimEnd() + '…';
}

/** Convert text to a URL-friendly slug */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Map rashi index (0-11) to its zodiac emoji */
export function getRashiEmoji(rashiIndex: number): string {
  const emojis = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
  return emojis[rashiIndex % 12] ?? '⭐';
}

/** Map rashi name (English) to its zodiac emoji */
export function getRashiEmojiByName(rashiName: string): string {
  const map: Record<string, string> = {
    aries: '♈', taurus: '♉', gemini: '♊', cancer: '♋',
    leo: '♌', virgo: '♍', libra: '♎', scorpio: '♏',
    sagittarius: '♐', capricorn: '♑', aquarius: '♒', pisces: '♓',
    mesha: '♈', vrishabha: '♉', mithuna: '♊', karka: '♋',
    simha: '♌', kanya: '♍', tula: '♎', vrishchika: '♏',
    dhanu: '♐', makara: '♑', kumbha: '♒', meena: '♓',
  };
  return map[rashiName.toLowerCase()] ?? '⭐';
}

/** Get a planet's symbol/emoji */
export function getPlanetEmoji(planet: string): string {
  const map: Record<string, string> = {
    sun: '☀️', moon: '🌙', mars: '♂️', mercury: '☿️',
    jupiter: '♃', venus: '♀️', saturn: '♄', rahu: '🐍', ketu: '🔥',
  };
  return map[planet.toLowerCase()] ?? '🪐';
}
