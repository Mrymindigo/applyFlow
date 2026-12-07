import { useSyncExternalStore } from "react";

const subscribe = () => () => { };

/** False on the server and during hydration, true afterwards (once localStorage can be read). */
export function useHydrated(): boolean {
    return useSyncExternalStore(subscribe, () => true, () => false);
}
