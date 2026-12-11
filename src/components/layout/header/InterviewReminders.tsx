"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FiBell, FiCalendar, FiClock, FiVideo, FiX } from "react-icons/fi";
import { useApplications } from "@/hooks/useApplications";
import { useI18n } from "@/context/LocaleContext";
import { useNow } from "@/hooks/useNow";
import { formatDateTime } from "@/utils/date";
import { getInterviewsWithinDays } from "@/utils/upcomingInterviews";


export default function InterviewReminders() {
    const { applications, isLoaded } = useApplications();
    const { dict, locale, dir } = useI18n();
    const now = useNow();
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);
    const t = dict.dashboard.reminders;
    const reminders = now ? getInterviewsWithinDays(applications, now, 7) : [];

    useEffect(() => {
        if (!open)
            return;
        const outside = (e: PointerEvent) => {
            if (!rootRef.current?.contains(e.target as Node))
                setOpen(false)
        };
        const escape = (e: KeyboardEvent) => {
            if (e.key === "Escape")
                setOpen(false)
        };
        document.addEventListener("pointerdown", outside);
        window.addEventListener("keydown", escape);
        return () => {
            document.removeEventListener("pointerdown", outside);
            window.removeEventListener("keydown", escape)
        }
    }, [open]);


    return (
        <div ref={rootRef} className="relative">
            <button
                type="button"
                onClick={() => setOpen(v => !v)}
                aria-label={t.title} aria-expanded={open}
                className="relative flex h-10 w-10 items-center justify-center rounded-full text-text-secondary transition hover:bg-primary-light hover:text-primary">
                <FiBell size={19} />
                {reminders.length > 0 &&
                    <span className="absolute inset-e-1 top-1 flex h-4.25 min-w-4.25 items-center justify-center rounded-full bg-status-rejected px-1 text-[10px] font-bold leading-none text-white">
                        {reminders.length > 9 ? "9+" : reminders.length}
                    </span>}
            </button>
            {
                open &&
                <div
                    dir={dir}
                    className="absolute end-0 top-12 z-50 w-[min(340px,calc(100vw-2rem))] rounded-2xl border border-border bg-surface p-4 shadow-xl max-sm:fixed max-sm:left-1/2 max-sm:right-auto max-sm:top-20 max-sm:w-[calc(100vw-2rem)] max-sm:max-w-[340px] max-sm:-translate-x-1/2"
                    >
                    <div className="flex items-center justify-between border-b border-border px-4 py-3">
                        <div>
                            <h3 className="text-sm font-bold text-text-primary">
                                {t.title}
                            </h3>
                            <p className="mt-0.5 text-[11px] text-text-secondary">
                                {t.subtitle}
                            </p>
                        </div>
                        <button type="button" onClick={() => setOpen(false)} aria-label={dict.common.close} className="rounded-lg p-1.5 text-text-muted hover:bg-black/5">
                            <FiX />
                        </button>
                    </div>
                    {!isLoaded || !now ?
                        <div className="space-y-2 p-4">
                            <div className="h-12 animate-pulse rounded-xl bg-black/5" />
                            <div className="h-12 animate-pulse rounded-xl bg-black/5" />
                        </div> : reminders.length === 0 ? <div className="flex flex-col items-center px-5 py-8 text-center">
                            <span className="mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-primary-light text-primary">
                                <FiBell />
                            </span>
                            <p className="text-sm font-semibold text-text-primary">
                                {t.emptyTitle}
                            </p>
                            <p className="mt-1 text-xs leading-5 text-text-secondary">
                                {t.emptyText}
                            </p>
                        </div> :
                            <ul className="max-h-80 divide-y divide-black/5 overflow-y-auto px-3">
                                {reminders.map(({ application, interview }) =>
                                    <li key={`${application.id}-${interview.id}`}
                                        className="flex items-center gap-3 py-3">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                                            <FiCalendar />
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-semibold text-text-primary">
                                                {application.company}
                                            </p>
                                            <p className="truncate text-xs text-text-secondary">
                                                {application.title}
                                            </p>
                                            <p className="mt-1 flex items-center gap-1 text-[11px] text-primary">
                                                <FiClock size={12} />
                                                {formatDateTime(interview.at, locale)}
                                            </p>
                                        </div>
                                        {interview.link &&
                                            <a href={interview.link} target="_blank" rel="noreferrer" aria-label={t.openMeeting} className="p-2 text-text-secondary hover:text-primary">
                                                <FiVideo />
                                            </a>
                                        }
                                    </li>)}
                            </ul>
                    }
                    <div className="border-t border-border px-4 py-3">
                        <Link href="/calendar" onClick={() => setOpen(false)} className="text-xs font-semibold text-primary hover:underline">
                            {t.viewCalendar}
                        </Link>
                    </div>
                </div>
            }
        </div>
    )
}
