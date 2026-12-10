import type { CalendarNotes } from "@/types/calendar";
import { createLocalStore } from "@/storage/createLocalStore";

const EMPTY: CalendarNotes = {};
const SCHEMA_VERSION = 1;

const store = createLocalStore<CalendarNotes>({
    key: "applyflow:calendar-notes",
    empty: EMPTY,
    read(parsed) {
        const raw = (parsed as { notes?: unknown } | null)?.notes;
        if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;

        const notes: CalendarNotes = {};
        for (const [date, value] of Object.entries(raw)) {
            if (/^\d{4}-\d{2}-\d{2}$/.test(date) && typeof value === "string") {
                notes[date] = value;
            }
        }
        return { value: notes };
    },
    write: (notes) => ({ version: SCHEMA_VERSION, notes }),
});

export const getSnapshot = store.getSnapshot;
export const getServerSnapshot = store.getServerSnapshot;
export const subscribe = store.subscribe;
export const setCalendarNotes = store.set;
