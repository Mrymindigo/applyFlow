"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

import type { Applications, ApplicationStatus, NewApplication, UseApplicationsResult } from "@/types/applications";
import { getServerSnapshot, getSnapshot, setApplications, subscribe } from "@/storage/applicationsStore";
import { createDemoApplications } from "@/storage/demoData";
import { newId } from "@/utils/id";
import { todayISO } from "@/utils/date";
import { applyEdit } from "@/utils/applicationUpdates";

/**
 * Applications live in a localStorage-backed external store (see storage/applicationsStore.ts),
 * so no Provider is needed: any component can call this hook.
 */
const subscribeNoop = () => () => { };

export function useApplications(): UseApplicationsResult {
    const applications = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
    const isLoaded = useSyncExternalStore(subscribeNoop, () => true, () => false);

    const addApplication = useCallback((data: NewApplication) => {
        const application: Applications = {
            ...data,
            interviews: data.interviews ?? [],
            id: newId(),
            createdAt: new Date().toISOString(),
            statusHistory: [{ status: data.status, at: data.appliedAt || todayISO() }],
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

    const updateApplication = useCallback((id: string, data: NewApplication) => {
        const today = todayISO();
        setApplications(getSnapshot().map((a) => (a.id === id ? applyEdit(a, data, today) : a)));
    }, []);

    const deleteApplication = useCallback((id: string) => {
        setApplications(getSnapshot().filter((a) => a.id !== id));
    }, []);

    const loadDemoData = useCallback(() => {
        setApplications([...createDemoApplications(todayISO()), ...getSnapshot()]);
    }, []);

    return useMemo(
        () => ({ applications, isLoaded, addApplication, updateStatus, updateApplication, deleteApplication, loadDemoData }),
        [applications, isLoaded, addApplication, updateStatus, updateApplication, deleteApplication, loadDemoData]
    );
}