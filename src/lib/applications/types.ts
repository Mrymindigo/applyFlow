export const APPLICATION_STATUSES = [
    "Applied",
    "Interview",
    "Offer",
    "Rejected",
] as const;
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export const JOB_TYPES = [
    "Full-Time",
    "Part-Time",
    "Contract",
    "Internship",
] as const;
export type JobType = (typeof JOB_TYPES)[number];

/** پیشنهاد برای فیلد «منبع»؛ کاربر می‌تواند هر متن دلخواهی بنویسد. */
export const SOURCE_SUGGESTIONS = [
    "LinkedIn",
    "Jobinja",
    "Jobvision",
    "IranTalent",
    "Quera",
    "Indeed",
    "Company website",
    "Referral",
] as const;

export interface StatusChange {
    status: ApplicationStatus;
    /** YYYY-MM-DD */
    at: string;
}

export interface Application {
    id: string;
    company: string;
    title: string;
    status: ApplicationStatus;
    type: JobType;
    location?: string;
    /** YYYY-MM-DD */
    appliedAt: string;
    source?: string;
    url?: string;
    salary?: string;
    contact?: string;
    /** YYYY-MM-DD */
    followUpAt?: string;
    notes?: string;
    /** تاریخچه‌ی تغییر وضعیت‌ها؛ برای آمار «مصاحبه‌شده» لازم است. */
    statusHistory: StatusChange[];
    createdAt: string;
    updatedAt: string;
}

/** چیزی که فرم تولید می‌کند. id و تاریخچه را خود برنامه می‌سازد. */
export type ApplicationInput = Omit<
    Application,
    "id" | "statusHistory" | "createdAt" | "updatedAt"
>;
