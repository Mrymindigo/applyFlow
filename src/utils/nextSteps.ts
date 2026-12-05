import type { Applications, Interview } from "@/types/applications";

export type NextStep =
    | { kind: "scheduled"; application: Applications; interview: Interview }
    | { kind: "inInterview"; application: Applications };

/**
 * What needs attention next:
 * 1. interviews that are scheduled and still in the future, soonest first;
 * 2. applications in the interview stage that have no future interview date yet.
 * `now` is a local "YYYY-MM-DDTHH:mm" string, which compares correctly as plain text.
 */
export function getNextSteps(applications: Applications[], now: string, limit = 4): NextStep[] {
    const scheduled: NextStep[] = [];
    const waiting: NextStep[] = [];

    for (const application of applications) {
        const upcoming = application.interviews
            .filter((i) => i.at >= now)
            .sort((a, b) => a.at.localeCompare(b.at));

        if (application.status === "Interview" || upcoming.length > 0) {
            if (upcoming.length > 0) {
                scheduled.push({ kind: "scheduled", application, interview: upcoming[0] });
            } else {
                waiting.push({ kind: "inInterview", application });
            }
        }
    }

    scheduled.sort((a, b) =>
        a.kind === "scheduled" && b.kind === "scheduled"
            ? a.interview.at.localeCompare(b.interview.at)
            : 0
    );
    return [...scheduled, ...waiting].slice(0, limit);
}
