/**
 * A tiny external store backed by localStorage, made to be consumed with useSyncExternalStore.
 *  - The server snapshot is always `empty`, so server and first client render match (no hydration errors).
 *  - Changes made in another tab arrive through the "storage" event.
 *  - If localStorage is blocked (private mode) the data simply lives in memory.
 *  - Data that cannot be read is copied to "<key>:backup" before anything overwrites it.
 * Moving to a real backend later means replacing this file only.
 */
export interface LocalStoreOptions<T> {
    key: string;
    /** Value for the server and for "nothing saved yet". Must be a stable reference. */
    empty: T;
    /** Turns parsed JSON into a value, or returns null if the data is unusable. */
    read: (parsed: unknown) => { value: T } | null;
    /** What to save for a value (e.g. an envelope with a schema version). */
    write: (value: T) => unknown;
}

export function createLocalStore<T>({ key, empty, read, write }: LocalStoreOptions<T>) {
    const listeners = new Set<() => void>();
    let cache: T = empty;
    let loaded = false;

    function backup(raw: string) {
        try {
            window.localStorage.setItem(`${key}:backup`, raw);
        } catch { /* nothing more we can do */ }
    }

    function load(): T {
        try {
            const raw = window.localStorage.getItem(key);
            if (!raw) return empty;

            let parsed: unknown;
            try {
                parsed = JSON.parse(raw);
            } catch {
                backup(raw);
                return empty;
            }

            const result = read(parsed);
            if (result === null) {
                backup(raw);
                return empty;
            }
            return result.value;
        } catch {
            return empty; // storage not available
        }
    }

    function getSnapshot(): T {
        if (typeof window === "undefined") return empty;
        if (!loaded) {
            cache = load();
            loaded = true;
        }
        return cache;
    }

    function emit() {
        listeners.forEach((l) => l());
    }

    function handleStorageEvent(e: StorageEvent) {
        if (e.key === key || e.key === null) {
            loaded = false;
            emit();
        }
    }

    function subscribe(listener: () => void) {
        listeners.add(listener);
        if (listeners.size === 1) window.addEventListener("storage", handleStorageEvent);
        return () => {
            listeners.delete(listener);
            if (listeners.size === 0) {
                window.removeEventListener("storage", handleStorageEvent);
                loaded = false; // may be stale next time, so read again then
            }
        };
    }

    function set(next: T) {
        cache = next;
        loaded = true;
        try {
            window.localStorage.setItem(key, JSON.stringify(write(next)));
        } catch { /* quota exceeded or blocked: keep the in-memory copy */ }
        emit();
    }

    return { getSnapshot, getServerSnapshot: () => empty, subscribe, set };
}
