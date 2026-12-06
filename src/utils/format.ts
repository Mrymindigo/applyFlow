import { Locale } from "@/types/enums/Locale";

/** Numbers follow the app language: Persian digits in "fa", Latin digits in "en". */
export function formatNumber(n: number, locale: Locale): string {
    return n.toLocaleString(locale === Locale.Fa ? "fa-IR" : "en-US");
}

/** Whole-number percentage, e.g. "۳۳٪" or "33%". */
export function formatPercent(n: number, locale: Locale): string {
    return (n / 100).toLocaleString(locale === Locale.Fa ? "fa-IR" : "en-US", {
        style: "percent",
        maximumFractionDigits: 0,
    });
}
