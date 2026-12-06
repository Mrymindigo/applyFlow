import { APPLICATION_STATUSES, type Applications, type ApplicationStatus } from "@/types/applications";

export type StatusFilter = ApplicationStatus | "all";
export type SortKey = "newest" | "oldest" | "company";

export function filterByStatus(list: Applications[], status: StatusFilter): Applications[] {
    return status === "all" ? list : list.filter((a) => a.status === status);
}

/** How many applications each filter chip would show. */
export function countByStatus(list: Applications[]): Record<StatusFilter, number> {
    const counts = { all: list.length } as Record<StatusFilter, number>;
    for (const s of APPLICATION_STATUSES) counts[s] = 0;
    for (const a of list) counts[a.status]++;
    return counts;
}

/** The day an application counts from: the applied date, or the day it was created. */
const sortDate = (a: Applications) => a.appliedAt ?? a.createdAt.slice(0, 10);

export function sortApplications(list: Applications[], key: SortKey, localeTag: string): Applications[] {
    const copy = [...list];
    switch (key) {
        case "oldest":
            return copy.sort((a, b) => sortDate(a).localeCompare(sortDate(b)) || a.createdAt.localeCompare(b.createdAt));
        case "company":
            return copy.sort((a, b) => a.company.localeCompare(b.company, localeTag));
        default:
            return copy.sort((a, b) => sortDate(b).localeCompare(sortDate(a)) || b.createdAt.localeCompare(a.createdAt));
    }
}