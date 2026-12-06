import { Locale } from "@/types/enums/Locale";

export const DEFAULT_LOCALE = Locale.Fa;
export const LOCALE_COOKIE = "locale";

export type Direction = "rtl" | "ltr";

export function localeDir(locale: Locale): Direction {
    return locale === Locale.Fa ? "rtl" : "ltr";
}

export function isLocale(value: unknown): value is Locale {
    return value === Locale.Fa || value === Locale.En;
}

/** Turns any cookie value (possibly missing or tampered with) into a valid Locale. */
export function resolveLocale(value?: string): Locale {
    return isLocale(value) ? value : DEFAULT_LOCALE;
}
