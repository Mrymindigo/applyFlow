"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import type { CalendarNotes } from "@/types/calendar";
import {
    getServerSnapshot,
    getSnapshot,
    setCalendarNotes,
    subscribe,
} from "@/storage/calendarNotesStore";

const subscribeNoop = () => () => {};

export function useCalendarNotes() {
    const notes = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
    const isLoaded = useSyncExternalStore(subscribeNoop, () => true, () => false);

    const saveNote = useCallback((date: string, value: string) => {
        const current = getSnapshot();
        const next: CalendarNotes = { ...current };
        if (value.trim()) next[date] = value;
        else delete next[date];
        setCalendarNotes(next);
    }, []);

    const deleteNote = useCallback((date: string) => {
        const next = { ...getSnapshot() };
        delete next[date];
        setCalendarNotes(next);
    }, []);

    return useMemo(
        () => ({ notes, isLoaded, saveNote, deleteNote }),
        [notes, isLoaded, saveNote, deleteNote]
    );
}
