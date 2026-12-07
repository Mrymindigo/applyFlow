import type { UserProfile } from "@/types/profile";
import { normalizeProfile } from "@/validation/profile";
import { createLocalStore } from "@/storage/createLocalStore";

const SCHEMA_VERSION = 1;

/** `null` means "nobody has set up a profile on this device yet". */
const store = createLocalStore<UserProfile | null>({
    key: "applyflow:profile",
    empty: null,
    read(parsed) {
        const raw = (parsed as { profile?: unknown } | null)?.profile;
        if (raw === null) return { value: null }; // explicitly signed out
        const profile = normalizeProfile(raw);
        return profile ? { value: profile } : null;
    },
    write: (profile) => ({ version: SCHEMA_VERSION, profile }),
});

export const getSnapshot = store.getSnapshot;
export const getServerSnapshot = store.getServerSnapshot;
export const subscribe = store.subscribe;
export const setProfile = store.set;
