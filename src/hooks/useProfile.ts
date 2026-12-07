"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

import { getServerSnapshot, getSnapshot, setProfile, subscribe } from "@/storage/profileStore";
import { normalizeProfile } from "@/validation/profile";
import { useHydrated } from "@/hooks/useHydrated";
import type { UserProfile } from "@/types/profile";

export function useProfile() {
    const profile = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
    const isLoaded = useHydrated();

    /** Creates or updates the profile. Returns false if the data is not valid (e.g. empty name). */
    const saveProfile = useCallback((input: UserProfile) => {
        const valid = normalizeProfile(input);
        if (!valid) return false;
        setProfile(valid);
        return true;
    }, []);

    /** Removes the profile only; applications are left untouched. */
    const signOut = useCallback(() => setProfile(null), []);

    return useMemo(() => ({ profile, isLoaded, saveProfile, signOut }), [profile, isLoaded, saveProfile, signOut]);
}
