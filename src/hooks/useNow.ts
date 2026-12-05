import { useSyncExternalStore } from "react";
import { nowLocalISO } from "@/utils/date";

const subscribe = () => () => { };

/**
 * Current local time as YYYY-MM-DDTHH:mm, or null on the server / during hydration.
 * Reading the clock through useSyncExternalStore avoids hydration mismatches
 * (the server and the user live in different time zones).
 */
export function useNow(): string | null {
  return useSyncExternalStore<string | null>(subscribe, nowLocalISO, () => null);
}
