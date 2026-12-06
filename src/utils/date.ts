import { Locale } from "@/types/enums/Locale";

/**
 * Dates are always STORED as Gregorian ISO strings (YYYY-MM-DD, or YYYY-MM-DDTHH:mm for interviews)
 * and only converted for DISPLAY. Persian users read the Jalali calendar, so for "fa" the
 * Intl API is asked for the persian calendar (this also gives Persian digits).
 */
function intlTag(locale: Locale): string {
  return locale === Locale.Fa ? "fa-IR-u-ca-persian" : "en-US";
}

/** Today as YYYY-MM-DD in the user's local timezone. */
export function todayISO(): string {
  return toISODate(new Date());
}

export function toISODate(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

/** YYYY-MM-DD plus/minus n days. */
export function addDaysISO(iso: string, days: number): string {
  const d = new Date(iso + "T00:00:00");
  d.setDate(d.getDate() + days);
  return toISODate(d);
}

/** Formats a Date for display, e.g. "Dec 5, 2026" or "۱۴ آذر ۱۴۰۵". */
export function formatDateObject(date: Date, locale: Locale): string {
  return date.toLocaleDateString(intlTag(locale), {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/** Formats a stored YYYY-MM-DD string for display ("—" when empty). */
export function formatDate(iso: string | undefined, locale: Locale): string {
  if (!iso) return "—";
  return formatDateObject(new Date(iso + "T00:00:00"), locale);
}

/** Formats a stored YYYY-MM-DDTHH:mm string, e.g. "Sat, Dec 5, 2:00 PM". */
export function formatDateTime(isoLocal: string, locale: Locale): string {
  return new Date(isoLocal).toLocaleString(intlTag(locale), {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

/** Now as local YYYY-MM-DDTHH:mm (minute precision, compares correctly as text). */
export function nowLocalISO(): string {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${toISODate(d)}T${hh}:${mm}`;
}
