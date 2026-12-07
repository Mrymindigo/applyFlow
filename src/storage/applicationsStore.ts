import type { Applications } from "@/types/applications";
import { normalizeApplication } from "@/validation/application";
import { createLocalStore } from "@/storage/createLocalStore";

const SCHEMA_VERSION = 2;
const EMPTY: Applications[] = [];

const store = createLocalStore<Applications[]>({
    key: "applyflow:applications",
    empty: EMPTY,
    read(parsed) {
        // Accept the current envelope and a bare array (older or hand-edited data).
        const list = Array.isArray(parsed)
            ? parsed
            : (parsed as { applications?: unknown } | null)?.applications;
        if (!Array.isArray(list)) return null;
        return { value: list.map(normalizeApplication).filter((a): a is Applications => a !== null) };
    },
    write: (applications) => ({ version: SCHEMA_VERSION, applications }),
});

export const getSnapshot = store.getSnapshot;
export const getServerSnapshot = store.getServerSnapshot;
export const subscribe = store.subscribe;
export const setApplications = store.set;
