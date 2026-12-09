import {
    APPLICATION_STATUSES,
    APPLY_SOURCES,
    SOURCES_WITH_NAME,
    type ApplySource,
    type Applications,
    type ApplicationStatus,
    type Interview,
    type StatusChange,
} from "@/types/applications";
import { newId } from "@/utils/id";
import { todayISO } from "@/utils/date";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const ISO_DATETIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/;

export function isApplicationStatus(value: unknown): value is ApplicationStatus {
    return APPLICATION_STATUSES.includes(value as ApplicationStatus);
}

const text = (v: unknown) => (typeof v === "string" ? v : undefined);

export function isApplySource(value: unknown): value is ApplySource {
    return APPLY_SOURCES.includes(value as ApplySource);
}

function normalizeHistory(raw: unknown): StatusChange[] {
    if (!Array.isArray(raw)) return [];
    return raw.flatMap((h): StatusChange[] =>
        h && isApplicationStatus(h.status) && typeof h.at === "string" && ISO_DATE.test(h.at)
            ? [{ status: h.status, at: h.at }]
            : []
    );
}

function normalizeInterviews(raw: unknown): Interview[] {
    if (!Array.isArray(raw)) return [];
    return raw.flatMap((i): Interview[] =>
        i && typeof i.at === "string" && ISO_DATETIME.test(i.at)
            ? [{
                id: text(i.id) || newId(),
                at: i.at,
                kind: text(i.kind),
                link: text(i.link),
                notes: text(i.notes),
            }]
            : []
    );
}

/**
 * Turns unknown data (localStorage, an imported file, an older app version)
 * into a valid Application, or null if it cannot be one.
 * Being lenient here is what makes future schema changes painless.
 */
export function normalizeApplication(raw: unknown): Applications | null {
    if (typeof raw !== "object" || raw === null) return null;
    const r = raw as Record<string, unknown>;

    const company = text(r.company)?.trim();
    if (!company || !isApplicationStatus(r.status)) return null;
    const status = r.status;

    const appliedAt =
        typeof r.appliedAt === "string" && ISO_DATE.test(r.appliedAt) ? r.appliedAt : undefined;

    const id =
        typeof r.id === "string" && r.id
            ? r.id
            : typeof r.id === "number"
                ? String(r.id)
                : newId();

    // History must exist and must end with the current status.
    const statusHistory = normalizeHistory(r.statusHistory);
    if (statusHistory.length === 0) {
        statusHistory.push({ status, at: appliedAt ?? todayISO() });
    } else if (statusHistory[statusHistory.length - 1].status !== status) {
        statusHistory.push({ status, at: todayISO() });
    }

    const createdAt =
        typeof r.createdAt === "string" && !Number.isNaN(Date.parse(r.createdAt))
            ? r.createdAt
            : `${appliedAt ?? todayISO()}T00:00:00.000Z`;

    // The exact name only makes sense for sources that ask for it.
    const source = isApplySource(r.source) ? r.source : undefined;
    const sourceName = source && SOURCES_WITH_NAME.includes(source) ? text(r.sourceName)?.trim() || undefined : undefined;

    return {
        id,
        company,
        status,
        createdAt,
        statusHistory,
        interviews: normalizeInterviews(r.interviews),
        title: text(r.title),
        type: text(r.type),
        location: text(r.location),
        appliedAt,
        notes: text(r.notes),
        source,
        sourceName,
    };
}
