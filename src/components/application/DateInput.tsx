
"use client";

import { useEffect, useRef, useState } from "react";
//react-day-picker version 9
// import { DayPicker } from "react-day-picker";
// import { DayPicker as PersianDayPicker } from "react-day-picker/persian";
import { DayPicker } from "@daypicker/react";
import { DayPicker as PersianDayPicker, faIR } from "@daypicker/persian";
import { FiCalendar } from "react-icons/fi";
import "react-day-picker/style.css";

import { useI18n } from "@/context/LocaleContext";
import { Locale } from "@/types/enums/Locale";
import { formatDateObject, toISODate } from "@/utils/date";

interface DateInputProps {
    /** Stored value: YYYY-MM-DD (always Gregorian). */
    value: string;
    onChange: (iso: string) => void;
    className?: string;
}

/**
 * Date field that shows the Jalali calendar for Persian and the Gregorian one for English.
 * The native <input type="date"> cannot do this, because browsers pick the calendar themselves.
 * The value in and out is always a plain Gregorian ISO string, so storage is unaffected.
 */
export default function DateInput({ value, onChange, className = "" }: DateInputProps) {
    const { locale, dir } = useI18n();
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);

    const selected = value ? new Date(value + "T00:00:00") : undefined;

    // Close on outside click, and on Escape (without also closing a modal around us).
    useEffect(() => {
        if (!open) return;
        const onPointerDown = (e: PointerEvent) => {
            if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
        };
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                e.stopPropagation(); // capture phase: runs before the modal's own listener
                setOpen(false);
            }
        };
        document.addEventListener("pointerdown", onPointerDown);
        window.addEventListener("keydown", onKeyDown, true);
        return () => {
            document.removeEventListener("pointerdown", onPointerDown);
            window.removeEventListener("keydown", onKeyDown, true);
        };
    }, [open]);

    const pick = (date: Date | undefined) => {
        if (!date) return;
        onChange(toISODate(date));
        setOpen(false);
    };

    return (
        <div ref={rootRef} className="relative">
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                className={`flex w-full items-center justify-between gap-2 text-start ${className}`}
            >
                <span>{selected ? formatDateObject(selected, locale) : "—"}</span>
                <FiCalendar size={16} className="text-text-secondary" />
            </button>

            {open && (
                <div className="absolute start-0 top-full z-50 mt-2 w-max rounded-xl border border-border bg-surface p-3 shadow-xl">
                    {locale === Locale.Fa ? (
                        <PersianDayPicker mode="single" selected={selected} onSelect={pick} defaultMonth={selected} dir={dir} />
                    ) : (
                        <DayPicker mode="single" selected={selected} onSelect={pick} defaultMonth={selected} dir={dir} />
                    )}
                </div>
            )}
        </div>
    );
}