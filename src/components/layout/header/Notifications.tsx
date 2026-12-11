
"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { FiBell, FiCalendar, FiClock } from "react-icons/fi";
import { useApplications } from "@/hooks/useApplications";
import { useI18n } from "@/context/LocaleContext";
import { useNow } from "@/hooks/useNow";
import { formatDateTime } from "@/utils/date";

export default function Notifications() {
    const [open, setOpen] = useState(false);
    const { applications, isLoaded } = useApplications();
    const { dict, locale, dir } = useI18n();
    const now = useNow();
    const t = dict.dashboard.reminders;
    const upcoming = useMemo(() => {
        if (!now) return [];
        const limit = new Date();
        limit.setDate(limit.getDate() + 7);
        const limitText = `${limit.getFullYear()}-${String(limit.getMonth() + 1).padStart(2, "0")}-${String(limit.getDate()).padStart(2, "0")}T23:59`;
        return applications.flatMap((application) =>
            application.interviews.filter((interview) => interview.at >= now && interview.at <= limitText)
                .map((interview) => ({ application, interview }))
        ).sort((a, b) => a.interview.at.localeCompare(b.interview.at));
    }, [applications, now]);

    return (
        <div className="relative">
            <button
                type="button"
                aria-label={t.title}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className="relative flex h-10 w-10 items-center justify-center rounded-full text-lg text-primary transition hover:bg-primary-light">
                <FiBell />
                {isLoaded && upcoming.length > 0 &&
                    <span className="absolute inset-e-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-status-rejected px-1 text-[9px] font-bold text-white">
                        {upcoming.length > 9 ? "9+" : upcoming.length}
                    </span>
                }
            </button>
            {open && <>
                <button aria-label={dict.common.close} className="fixed inset-0 z-40 cursor-default" onClick={() => setOpen(false)} />
                <div dir={dir} className="absolute end-0 top-12 z-50 w-[min(340px,calc(100vw-2rem))] rounded-2xl border border-border bg-surface p-4 shadow-xl">
                    <div className="mb-3 flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-text-primary">{t.title}</h3>
                        <span className="rounded-full bg-primary-light px-2 py-1 text-[10px] font-semibold text-primary">{upcoming.length}</span>
                    </div>
                    {!isLoaded || !now ? (
                        <div className="space-y-2"><div className="h-14 animate-pulse rounded-xl bg-background" /><div className="h-14 animate-pulse rounded-xl bg-background" /></div>
                    ) : upcoming.length === 0 ? (
                        <div className="flex flex-col items-center py-6 text-center">
                            <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary-light text-primary"><FiBell /></span>
                            <p className="text-sm font-medium text-text-primary">{t.emptyTitle}</p>
                            <p className="mt-1 text-xs text-text-secondary">{t.emptyText}</p>
                        </div>
                    ) : (
                        <ul className="max-h-72 space-y-2 overflow-y-auto">
                            {upcoming.map(({ application, interview }) => <li key={`${application.id}-${interview.id}`} className="rounded-xl bg-background p-3">
                                <p className="truncate text-sm font-semibold text-text-primary">{application.title || application.company}</p>
                                <p className="mt-0.5 truncate text-xs text-text-secondary">{application.company}</p>
                                <p className="mt-2 flex items-center gap-1 text-[11px] text-primary"><FiClock />{formatDateTime(interview.at, locale)}</p>
                            </li>)}
                        </ul>
                    )}
                    <Link
                        href="/calendar"
                        onClick={() => setOpen(false)}
                        className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-white transition hover:bg-primary-hover"
                    >
                        <FiCalendar size={14} />
                        {t.viewCalendar}
                    </Link>
                </div>
            </>}
        </div>
    );
}
