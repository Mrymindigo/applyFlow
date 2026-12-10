export const APPLICATION_STATUSES = [
    "Applied",
    "Interview",
    "Offer",
    "Rejected",
] as const;

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

/** How the person applied. Stored as these fixed keys and translated only when shown. */
export const APPLY_SOURCES = [
    "linkedin",
    "companySite",
    "jobBoard",
    "email",
    "referral",
    "other",
] as const;

export type ApplySource = (typeof APPLY_SOURCES)[number];

/** For these, the form also asks for the exact name (e.g. "Jobinja", "Telegram channel"). */
export const SOURCES_WITH_NAME: readonly ApplySource[] = ["jobBoard", "other"];

/** One entry of an application's timeline. `at` is a date: YYYY-MM-DD. */
export interface StatusChange {
    status: ApplicationStatus;
    at: string;
}

/** A scheduled interview. `at` is local date and time: YYYY-MM-DDTHH:mm. */
export interface Interview {
    id: string;
    at: string;
    kind?: string;
    link?: string;
    notes?: string;
}

export interface Applications {
    id: string;
    company: string;
    /** Current status. Always equal to the last entry of statusHistory. */
    status: ApplicationStatus;
    /** When the record was created (ISO timestamp), used for stable ordering. */
    createdAt: string;
    /** Every status the application has been in, oldest first. */
    statusHistory: StatusChange[];
    interviews: Interview[];
    title?: string;
    type?: string;
    location?: string;
    appliedAt?: string; // YYYY-MM-DD
    notes?: string;
    /** How the person applied (LinkedIn, email...). Optional: older records do not have it. */
    source?: ApplySource;
    /** The exact site or app, only for "jobBoard" and "other". */
    sourceName?: string;
}

/** What the form provides; id, history and timestamps are added by the store. */
export type NewApplication = Omit<
    Applications,
    "id" | "createdAt" | "statusHistory" | "interviews"
> & {
    interviews: Interview[];
};

export interface UseApplicationsResult {
    applications: Applications[];
    /** False on the server and during hydration; true once localStorage has been read. */
    isLoaded: boolean;
    addApplication: (data: NewApplication) => void;
    updateStatus: (id: string, status: ApplicationStatus) => void;
    /** Saves an edit from the form; a changed status is added to the history. */
    updateApplication: (id: string, data: NewApplication) => void;
    deleteApplication: (id: string) => void;
    /** Adds sample applications (dates relative to today) so the app can be tried without typing. */
    loadDemoData: () => void;
}