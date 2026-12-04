export type ApplicationStatus =
    | "Applied"
    | "Interview"
    | "Rejected"
    | "Offer";

export interface Applications {
    id: number;
    company: string;
    status: ApplicationStatus;
    // فیلدهای جدید (اختیاری تا کدهای قبلی خراب نشن)
    title?: string;
    type?: string;
    location?: string;
    appliedAt?: string; // YYYY-MM-DD
    notes?: string;
}

export type NewApplication = Omit<Applications, "id">;

export interface SidebarContextValue {
    open: boolean
    openSidebar: () => void
    closeSidebar: () => void
}

export interface ApplicationsContextType {
    applications: Applications[];
    setApplications: React.Dispatch<
        React.SetStateAction<Applications[]>
    >;
    addApplication: (data: NewApplication) => void;
}