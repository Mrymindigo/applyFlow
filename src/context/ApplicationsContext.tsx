
"use client";

import {
    createContext,
    useContext,
    useState,
    useCallback,
    useMemo,
    useSyncExternalStore,
    type ReactNode,
} from "react";

import type {
    Applications,
    ApplicationStatus,
    NewApplication,
    SidebarContextValue,
    ApplicationsContextType
} from "@/types/applications";
import {
    getServerSnapshot,
    getSnapshot,
    setApplications,
    subscribe,
} from "@/storage/applicationsStore";
import { createDemoApplications } from "@/storage/demoData";
import { newId } from "@/utils/id";
import { todayISO } from "@/utils/date";



const SidebarContext = createContext<SidebarContextValue | null>(null)

/**
 * Applications live in a localStorage-backed external store (see storage/applicationsStore.ts),
 * so no Provider is needed: any component can call this hook.
 * (This file will be split into hooks/ and context/ in a later cleanup commit.)
 */
const subscribeNoop = () => () => { };

export function useApplications(): ApplicationsContextType {
    const applications = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
    const isLoaded = useSyncExternalStore(subscribeNoop, () => true, () => false);

    const addApplication = useCallback((data: NewApplication) => {
        const application: Applications = {
            ...data,
            id: newId(),
            createdAt: new Date().toISOString(),
            statusHistory: [{ status: data.status, at: data.appliedAt || todayISO() }],
            interviews: [],
        };
        setApplications([application, ...getSnapshot()]);
    }, []);

    const updateStatus = useCallback((id: string, status: ApplicationStatus) => {
        setApplications(
            getSnapshot().map((a) =>
                a.id === id && a.status !== status
                    ? { ...a, status, statusHistory: [...a.statusHistory, { status, at: todayISO() }] }
                    : a
            )
        );
    }, []);

    const loadDemoData = useCallback(() => {
        setApplications([...createDemoApplications(todayISO()), ...getSnapshot()]);
    }, []);

    return useMemo(
        () => ({ applications, isLoaded, addApplication, updateStatus, loadDemoData }),
        [applications, isLoaded, addApplication, updateStatus, loadDemoData]
    );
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
