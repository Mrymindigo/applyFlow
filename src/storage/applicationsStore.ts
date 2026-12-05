import type { Applications } from "@/types/applications";
import { normalizeApplication } from "@/validation/application";

/**
 * A tiny external store backed by localStorage, consumed with useSyncExternalStore.
 * - Server snapshot is always empty, so server and first client render match (no hydration errors).
 * - Changes made in another tab arrive through the "storage" event.
 * - If localStorage is blocked (private mode) the app keeps working in memory.
 * To move to a real backend later, only this file has to change.
 */

const STORAGE_KEY = "applyflow:applications";
const SCHEMA_VERSION = 2;

const EMPTY: Applications[] = [];
const listeners = new Set<() => void>();
let cache: Applications[] | null = null;

/** Keeps a copy of data we could not read, so a bug never silently destroys the user's data. */
function backup(raw: string) {
    try {
        window.localStorage.setItem(`${STORAGE_KEY}:backup`, raw);
    } catch { /* nothing more we can do */ }
}

function readFromStorage(): Applications[] {
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];

        let parsed: unknown;
        try {
            parsed = JSON.parse(raw);
        } catch {
            backup(raw);
            return [];
        }

        const list = Array.isArray(parsed)
            ? parsed
            : (parsed as { applications?: unknown } | null)?.applications;
        if (!Array.isArray(list)) {
            backup(raw);
            return [];
        }

        return list
            .map(normalizeApplication)
            .filter((a): a is Applications => a !== null);
    } catch {
        return []; // storage not available
    }
}

export function getSnapshot(): Applications[] {
    if (typeof window === "undefined") return EMPTY;
    if (cache === null) cache = readFromStorage();
    return cache;
}

export function getServerSnapshot(): Applications[] {
    return EMPTY;
}

function emit() {
    listeners.forEach((l) => l());
}

function handleStorageEvent(e: StorageEvent) {
    if (e.key === STORAGE_KEY || e.key === null) {
        cache = null;
        emit();
    }
}

export function subscribe(listener: () => void) {
    listeners.add(listener);
    if (listeners.size === 1) window.addEventListener("storage", handleStorageEvent);
    return () => {
        listeners.delete(listener);
        if (listeners.size === 0) {
            window.removeEventListener("storage", handleStorageEvent);
            cache = null; // may be stale next time, re-read then
        }
    };
}

export function setApplications(next: Applications[]) {
    cache = next;
    try {
        window.localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ version: SCHEMA_VERSION, applications: next })
        );
    } catch { /* quota exceeded or blocked: keep the in-memory copy */ }
    emit();
}
