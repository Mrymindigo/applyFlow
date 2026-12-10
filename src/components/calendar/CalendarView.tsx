"use client";

import { useEffect, useMemo, useState } from "react";
import {
    FiCalendar,
    FiChevronLeft,
    FiChevronRight,
    FiClock,
    FiFileText,
    FiSave,
    FiTrash2,
} from "react-icons/fi";

import { useI18n } from "@/context/LocaleContext";
import { useApplications } from "@/hooks/useApplications";
import { useCalendarNotes } from "@/hooks/useCalendarNotes";
import { toISODate } from "@/utils/date";
import { Locale } from "@/types/enums/Locale";

type CalendarDay = {
    date: Date;
    iso: string;
    dayNumber: string;
    inCurrentMonth: boolean;
};

function getCalendarParts(date: Date, locale: Locale) {
    const localeTag = locale === Locale.Fa ? "fa-IR-u-ca-persian" : "en-US";
    const parts = new Intl.DateTimeFormat(localeTag, {
        year: "numeric",
        month: "numeric",
    }).formatToParts(date);
    return {
        year: parts.find((part) => part.type === "year")?.value ?? "",
        month: parts.find((part) => part.type === "month")?.value ?? "",
    };
}

function getMonthKey(date: Date, locale: Locale) {
    const { year, month } = getCalendarParts(date, locale);
    return `${year}-${month}`;
}

function getMonthTitle(date: Date, locale: Locale) {
    return new Intl.DateTimeFormat(
        locale === Locale.Fa ? "fa-IR-u-ca-persian" : "en-US",
        { month: "long", year: "numeric" }
    ).format(date);
}

function getDayNumber(date: Date, locale: Locale) {
    const parts = new Intl.DateTimeFormat(
        locale === Locale.Fa ? "fa-IR-u-ca-persian" : "en-US",
        { day: "numeric" }
    ).formatToParts(date);
    return parts.find((part) => part.type === "day")?.value ?? "";
}

function getWeekdayLabels(locale: Locale) {
    // 2024-03-24 was a Sunday; 2024-03-23 was a Saturday.
    const start = locale === Locale.Fa
        ? new Date(2024, 2, 23)
        : new Date(2024, 2, 24);
    const formatter = new Intl.DateTimeFormat(
        locale === Locale.Fa ? "fa-IR" : "en-US",
        { weekday: "short" }
    );
    return Array.from({ length: 7 }, (_, index) => {
        const date = new Date(start);
        date.setDate(start.getDate() + index);
        return formatter.format(date);
    });
}

function getCalendarDays(anchor: Date, locale: Locale): CalendarDay[] {
    const monthKey = getMonthKey(anchor, locale);
    const firstDay = new Date(anchor);
    firstDay.setHours(12, 0, 0, 0);

    // Walk back to the first day of this locale's month. This also works when
    // a Jalali month begins in the previous Gregorian month.
    while (true) {
        const previous = new Date(firstDay);
        previous.setDate(previous.getDate() - 1);
        if (getMonthKey(previous, locale) !== monthKey) break;
        firstDay.setDate(firstDay.getDate() - 1);
    }

    // Persian weeks begin on Saturday; English weeks begin on Sunday.
    const weekdayOffset = locale === Locale.Fa
        ? (firstDay.getDay() + 1) % 7
        : firstDay.getDay();
    const gridStart = new Date(firstDay);
    gridStart.setDate(firstDay.getDate() - weekdayOffset);

    return Array.from({ length: 42 }, (_, index) => {
        const date = new Date(gridStart);
        date.setDate(gridStart.getDate() + index);
        return {
            date,
            iso: toISODate(date),
            dayNumber: getDayNumber(date, locale),
            inCurrentMonth: getMonthKey(date, locale) === monthKey,
        };
    });
}

function moveCalendarMonth(date: Date, amount: number, locale: Locale) {
    const next = new Date(date);
    next.setDate(15);
    next.setMonth(next.getMonth() + amount);
    // A Gregorian month step can occasionally land in the same Jalali month.
    if (getMonthKey(next, locale) === getMonthKey(date, locale)) {
        next.setDate(next.getDate() + amount * 15);
    }
    return next;
}

export default function CalendarView() {
    const { dict, locale, dir } = useI18n();
    const { applications } = useApplications();
    const { notes, isLoaded: notesLoaded, saveNote, deleteNote } = useCalendarNotes();
    const c = dict.calendar;

    const [anchorDate, setAnchorDate] = useState<Date | null>(null);
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [draft, setDraft] = useState("");
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const today = new Date();
        setAnchorDate(today);
        setSelectedDate(toISODate(today));
    }, []);

    useEffect(() => {
        setDraft(selectedDate ? notes[selectedDate] ?? "" : "");
    }, [selectedDate, notes]);

    const interviewDates = useMemo(() => {
        const dates = new Set<string>();
        applications.forEach((application) => {
            application.interviews.forEach((interview) => {
                dates.add(toISODate(new Date(interview.at)));
            });
        });
        return dates;
    }, [applications]);

    const selectedInterviews = useMemo(() => {
        if (!selectedDate) return [];
        return applications.flatMap((application) =>
            application.interviews
                .filter((interview) => toISODate(new Date(interview.at)) === selectedDate)
                .map((interview) => ({ application, interview }))
        ).sort((a, b) => a.interview.at.localeCompare(b.interview.at));
    }, [applications, selectedDate]);

    if (!anchorDate || !selectedDate) {
        return <div className="mt-8 h-[520px] animate-pulse rounded-3xl bg-surface" />;
    }

    const days = getCalendarDays(anchorDate, locale);
    const weekdays = getWeekdayLabels(locale);
    const todayISO = toISODate(new Date());
    const selectedDateLabel = new Intl.DateTimeFormat(
        locale === Locale.Fa ? "fa-IR-u-ca-persian" : "en-US",
        { dateStyle: "full" }
    ).format(new Date(`${selectedDate}T12:00:00`));

    const handleSave = () => {
        saveNote(selectedDate, draft);
        setSaved(true);
    };

    return (
        <div className="mt-8 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold text-text-primary">{c.title}</h1>
                <p className="text-sm text-text-secondary">{c.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.65fr)_minmax(280px,0.85fr)]">
                <section className="rounded-3xl border border-border bg-surface p-4 shadow-sm sm:p-6">
                    <div className="mb-6 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                            <FiCalendar className="text-primary" size={19} />
                            <h2 className="text-lg font-bold text-text-primary">
                                {getMonthTitle(anchorDate, locale)}
                            </h2>
                        </div>
                        <div className="flex items-center gap-1">
                            <button
                                type="button"
                                onClick={() => setAnchorDate(moveCalendarMonth(anchorDate, -1, locale))}
                                aria-label={c.previousMonth}
                                className="rounded-lg p-2 text-text-secondary transition hover:bg-primary-light hover:text-primary"
                            >
                                <FiChevronLeft size={18} />
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    const today = new Date();
                                    setAnchorDate(today);
                                    setSelectedDate(toISODate(today));
                                    setSaved(false);
                                }}
                                className="rounded-lg px-3 py-2 text-xs font-semibold text-primary transition hover:bg-primary-light"
                            >
                                {dict.common.today}
                            </button>
                            <button
                                type="button"
                                onClick={() => setAnchorDate(moveCalendarMonth(anchorDate, 1, locale))}
                                aria-label={c.nextMonth}
                                className="rounded-lg p-2 text-text-secondary transition hover:bg-primary-light hover:text-primary"
                            >
                                <FiChevronRight size={18} />
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-7 gap-1 sm:gap-2" dir={dir}>
                        {weekdays.map((day, index) => (
                            <div key={`${day}-${index}`} className="pb-2 text-center text-xs font-semibold text-text-muted">
                                {day}
                            </div>
                        ))}
                        {days.map((day) => {
                            const isToday = day.iso === todayISO;
                            const isSelected = day.iso === selectedDate;
                            const hasNote = Boolean(notes[day.iso]?.trim());
                            const hasInterview = interviewDates.has(day.iso);
                            return (
                                <button
                                    key={day.iso}
                                    type="button"
                                    onClick={() => {
                                        setSelectedDate(day.iso);
                                        setSaved(false);
                                    }}
                                    aria-pressed={isSelected}
                                    aria-label={`${day.dayNumber}${hasNote ? `, ${c.hasNote}` : ""}${hasInterview ? `, ${c.hasInterview}` : ""}`}
                                    className={`relative flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl py-2 text-sm transition sm:min-h-16 ${
                                        isSelected
                                            ? "bg-primary text-white shadow-sm"
                                            : isToday
                                                ? "bg-primary-light font-bold text-primary"
                                                : day.inCurrentMonth
                                                    ? "text-text-primary hover:bg-primary-light"
                                                    : "text-text-muted/50 hover:bg-background"
                                    }`}
                                >
                                    <span>{day.dayNumber}</span>
                                    <span className="flex h-1.5 items-center gap-1">
                                        {hasInterview && <span className={`h-1.5 w-1.5 rounded-full ${isSelected ? "bg-white" : "bg-violet-500"}`} />}
                                        {hasNote && <span className={`h-1.5 w-1.5 rounded-full ${isSelected ? "bg-white" : "bg-amber-500"}`} />}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-4 text-xs text-text-secondary">
                        <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-violet-500" />{c.interview}</span>
                        <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-amber-500" />{c.note}</span>
                    </div>
                </section>

                <aside className="flex flex-col gap-5 rounded-3xl border border-border bg-surface p-4 shadow-sm sm:p-6">
                    <div className="flex flex-col gap-1">
                        <p className="text-xs font-medium text-text-muted">{c.selectedDay}</p>
                        <h2 className="text-base font-bold text-text-primary">{selectedDateLabel}</h2>
                    </div>

                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-2">
                            <FiFileText className="text-primary" size={17} />
                            <h3 className="text-sm font-bold text-text-primary">{c.dailyNote}</h3>
                        </div>
                        <textarea
                            value={draft}
                            onChange={(event) => {
                                setDraft(event.target.value);
                                setSaved(false);
                            }}
                            rows={5}
                            maxLength={2000}
                            placeholder={c.notePlaceholder}
                            aria-label={c.dailyNote}
                            className="w-full resize-y rounded-2xl border border-border bg-background px-4 py-3 text-sm leading-7 text-text-primary outline-none transition placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/10"
                        />
                        <div className="flex items-center justify-between gap-3">
                            <span className="text-[11px] text-text-muted">{c.characterCount.replace("{count}", String(draft.length))}</span>
                            <div className="flex items-center gap-2">
                                {notes[selectedDate] && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            deleteNote(selectedDate);
                                            setDraft("");
                                            setSaved(false);
                                        }}
                                        className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50"
                                    >
                                        <FiTrash2 size={14} /> {dict.common.delete}
                                    </button>
                                )}
                                <button
                                    type="button"
                                    onClick={handleSave}
                                    disabled={!notesLoaded || draft === (notes[selectedDate] ?? "")}
                                    className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <FiSave size={14} /> {dict.common.save}
                                </button>
                            </div>
                        </div>
                        {saved && <p role="status" className="text-xs font-medium text-emerald-600">{c.noteSaved}</p>}
                    </div>

                    <div className="border-t border-border pt-5">
                        <div className="mb-3 flex items-center gap-2">
                            <FiClock className="text-primary" size={17} />
                            <h3 className="text-sm font-bold text-text-primary">{c.events}</h3>
                        </div>
                        {selectedInterviews.length === 0 ? (
                            <p className="rounded-xl bg-background px-3 py-4 text-xs leading-6 text-text-secondary">{c.noEvents}</p>
                        ) : (
                            <ul className="flex flex-col gap-3">
                                {selectedInterviews.map(({ application, interview }) => (
                                    <li key={interview.id} className="rounded-xl bg-violet-50/70 px-3 py-3">
                                        <p className="text-sm font-semibold text-text-primary">{application.title || c.untitledRole}</p>
                                        <p className="mt-1 text-xs text-text-secondary">{application.company}</p>
                                        <p className="mt-2 text-xs font-medium text-violet-700">
                                            {new Intl.DateTimeFormat(locale === Locale.Fa ? "fa-IR-u-ca-persian" : "en-US", {
                                                hour: "numeric",
                                                minute: "2-digit",
                                            }).format(new Date(interview.at))}
                                            {interview.kind ? ` · ${interview.kind}` : ""}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </aside>
            </div>
        </div>
    );
}
