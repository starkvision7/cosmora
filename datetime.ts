/**
 * Date/time utilities for Indian locale and timezone handling.
 */

/** Format a Date as DD/MM/YYYY */
export function formatIndianDate(date: Date): string {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

/** Format hours (0-23) and minutes to 12-hour with AM/PM */
export function formatTime12h(hours: number, minutes: number): string {
  const period = hours >= 12 ? 'PM' : 'AM';
  const h12 = hours % 12 || 12;
  const mm = String(minutes).padStart(2, '0');
  return `${h12}:${mm} ${period}`;
}

/**
 * Returns the UTC offset in fractional hours for a given IANA timezone.
 * Falls back to 5.5 (IST) if the timezone cannot be resolved.
 */
export function getTimezoneOffset(timezone: string): number {
  try {
    const now = new Date();
    const utcString = now.toLocaleString('en-US', { timeZone: 'UTC' });
    const tzString = now.toLocaleString('en-US', { timeZone: timezone });
    const diffMs = new Date(tzString).getTime() - new Date(utcString).getTime();
    return diffMs / (1000 * 60 * 60);
  } catch {
    return 5.5; // default IST
  }
}

/** Parse a DD/MM/YYYY string into a Date (local time, midnight). Returns null on invalid input. */
export function parseIndianDate(dateString: string): Date | null {
  const parts = dateString.split('/');
  if (parts.length !== 3) return null;

  const day = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1;
  const year = parseInt(parts[2], 10);

  if (isNaN(day) || isNaN(month) || isNaN(year)) return null;
  if (day < 1 || day > 31 || month < 0 || month > 11 || year < 1) return null;

  const date = new Date(year, month, day);
  // Validate the date didn't roll over (e.g. Feb 30 → Mar 2)
  if (date.getDate() !== day || date.getMonth() !== month || date.getFullYear() !== year) {
    return null;
  }
  return date;
}

/** Returns IST offset in hours: 5.5 */
export function getISTOffset(): number {
  return 5.5;
}

/** Format a Date as a relative time string ("2 hours ago", "just now", etc.) */
export function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)} days ago`;
  return formatIndianDate(date);
}
