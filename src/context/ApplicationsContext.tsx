
"use client";

import {
    createContext,
    useContext,
    useState,
    useCallback,
    useMemo,
    type ReactNode,
} from "react";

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

interface SidebarContextValue {
    open: boolean
    openSidebar: () => void
    closeSidebar: () => void
}
const SidebarContext = createContext<SidebarContextValue | null>(null)

interface ApplicationsContextType {
    applications: Applications[];
    setApplications: React.Dispatch<
        React.SetStateAction<Applications[]>
    >;
    addApplication: (data: NewApplication) => void;
}

const ApplicationsContext =
    createContext<ApplicationsContextType | null>(null);

export function ApplicationsProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [applications, setApplications] = useState<Applications[]>([
        {
            id: 1,
            company: "Google",
            status: "Applied",
            title: "Front-End Developer",
            type: "Full-Time",
            location: "Remote",
            appliedAt: "2026-11-14",
        },
        {
            id: 2,
            company: "Meta",
            status: "Interview",
            title: "React Engineer",
            type: "Full-Time",
            location: "London, UK",
            appliedAt: "2026-11-12",
        },
        {
            id: 3,
            company: "Amazon",
            status: "Applied",
            title: "UI Engineer",
            type: "Contract",
            location: "Berlin, Germany",
            appliedAt: "2026-11-10",
        },
    ]);

    const addApplication = (data: NewApplication) => {
        setApplications((prev) => [
            { ...data, id: Math.max(0, ...prev.map((a) => a.id)) + 1 },
            ...prev,
        ]);
    };

    return (
        <ApplicationsContext.Provider
            value={{ applications, setApplications, addApplication }}
        >
            {children}
        </ApplicationsContext.Provider>
    );
}

export function useApplications() {
    const context = useContext(ApplicationsContext);

    if (!context) {
        throw new Error(
            "useApplications must be used within ApplicationsProvider"
        );
    }

    return context;
}


// sidebar provider
export function SidebarProvider({ children }: { children: React.ReactNode }) {
    const [open, setOpen] = useState(false)
    const openSidebar = useCallback(() => setOpen(true), [])
    const closeSidebar = useCallback(() => setOpen(false), [])
    const value = useMemo(() => ({ open, openSidebar, closeSidebar }), [open, openSidebar, closeSidebar])

    return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
}

export function useSidebar() {
    const ctx = useContext(SidebarContext)
    if (!ctx) throw new Error('useSidebar must be used inside <SidebarProvider>')
    return ctx
}
