import type { Applications } from "@/types/applications";

export function getTotalApplications(applications: Applications[]) {
    return applications.length;
}

/**
 * "Has this application ever reached the interview stage?"
 * Uses the status history, so an application that was interviewed and later rejected still counts.
 * Having a scheduled interview or an offer also implies it (covers applications added directly in a later stage).
 */
export function hasReachedInterview(app: Applications) {
    return (
        app.statusHistory.some((h) => h.status === "Interview") ||
        app.interviews.length > 0 ||
        app.status === "Offer"
    );
}

export function getTotalInterviews(applications: Applications[]) {
    return applications.filter(hasReachedInterview).length;
}

/** Offers received (from history, so an offer you later declined still counts as received). */
export function getTotalOffers(applications: Applications[]) {
    return applications.filter(
        (app) => app.status === "Offer" || app.statusHistory.some((h) => h.status === "Offer")
    ).length;
}

/** Rejections are final, so the current status is what matters. */
export function getTotalRejected(applications: Applications[]) {
    return applications.filter((app) => app.status === "Rejected").length;
}

/**
 * Interview rate = interviewed applications / all applications (the standard funnel conversion).
 * Returns null when there is no data, so the UI can show "—" instead of a misleading 0%.
 * Note: recent applications that simply have not been answered yet lower this number.
 */
export function getInterviewRate(applications: Applications[]): number | null {
    if (applications.length === 0) return null;
    return Math.round((getTotalInterviews(applications) / applications.length) * 100);
}
