import type { Applications, NewApplication } from "@/types/applications";

/**
 * Applies an edit from the form to an application and keeps the status history truthful:
 * - changing the status appends a history entry dated today;
 * - changing the applied date also moves the first "applied" entry, so the timeline matches.
 * (Pure function, so it can be tested without React.)
 */
export function applyEdit(app: Applications, data: NewApplication, today: string): Applications {
    let statusHistory = app.statusHistory;

    const first = statusHistory[0];
    if (data.appliedAt && data.appliedAt !== app.appliedAt && first && first.at === app.appliedAt) {
        statusHistory = [{ ...first, at: data.appliedAt }, ...statusHistory.slice(1)];
    }

    if (data.status !== app.status) {
        statusHistory = [...statusHistory, { status: data.status, at: today }];
    }

    return { ...app, ...data, statusHistory };
}