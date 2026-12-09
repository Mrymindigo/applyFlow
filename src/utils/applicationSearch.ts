import type { Dictionary } from "@/dictionary";
import type { Applications } from "@/types/applications";
import { jobTypeLabel } from "@/utils/labels";

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

/**
 * Makes two spellings of the same text comparable:
 * Arabic ي/ك vs Persian ی/ک (keyboards mix them up), Persian/Arabic vs Latin digits,
 * half-spaces (ZWNJ), Arabic diacritics, Latin accents, and letter case.
 */
export function normalizeText(input: string): string {
    return input
        .normalize("NFKD")
        .replace(/[\u064B-\u065F\u0670\u0300-\u036F]/g, "")
        .replace(/\u200C/g, " ")
        .replace(/ي/g, "ی")
        .replace(/ك/g, "ک")
        .replace(/[۰-۹]/g, (d) => String(PERSIAN_DIGITS.indexOf(d)))
        .replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)))
        .toLowerCase()
        .trim();
}

/** The label of how the person applied, as shown to them: "LinkedIn", "Job boards · Jobinja"... */
export function sourceLabel(dict: Dictionary, app: Applications): string {
    if (!app.source) return "";
    const label = dict.applySource[app.source];
    return app.sourceName ? `${label} · ${app.sourceName}` : label;
}

/**
 * Applications matching every word of the query, in any of: company, position, location, notes,
 * and the status, job type and apply source as the user sees them (in the current language).
 */
export function searchApplications(list: Applications[], query: string, dict: Dictionary): Applications[] {
    const words = normalizeText(query).split(/\s+/).filter(Boolean);
    if (words.length === 0) return list;

    return list.filter((app) => {
        const haystack = normalizeText(
            [
                app.company,
                app.title,
                app.location,
                app.notes,
                dict.status[app.status],
                jobTypeLabel(dict, app.type),
                sourceLabel(dict, app),
            ]
                .filter(Boolean)
                .join(" ")
        );
        return words.every((w) => haystack.includes(w));
    });
}
