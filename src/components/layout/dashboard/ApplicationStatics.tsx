"use client";

import type { IconType } from "react-icons";
import { MdOutlineMarkEmailRead, MdOutlineHandshake, MdOutlineCancel } from "react-icons/md";
import { RiVideoOnAiFill } from "react-icons/ri";

import { useApplications } from "@/context/ApplicationsContext";
import { useI18n } from "@/context/LocaleContext";
import {
    getTotalApplications,
    getTotalInterviews,
    getTotalOffers,
    getTotalRejected,
} from "@/utils/ApplicationStats";
import { formatNumber } from "@/utils/format";

function Stat({
    icon: Icon,
    value,
    label,
    tone,
}: {
    icon: IconType;
    value: string;
    label: string;
    /** Same colours as the status badges, so a colour always means the same thing. */
    tone: string;
}) {
    return (
        <div className="flex flex-col items-center gap-2">
            <div className={`flex h-12 w-12 items-center justify-center rounded-full ${tone}`}>
                <Icon size={28} />
            </div>
            <span className="text-4xl font-bold text-text-primary">{value}</span>
            <span className="text-center text-xs text-text-secondary">{label}</span>
        </div>
    );
}

export default function ApplicationStatics() {
    const { applications } = useApplications();
    const { dict, locale } = useI18n();
    const s = dict.dashboard.stats;
    const n = (value: number) => formatNumber(value, locale);

    return (
        <div className="grid h-full w-full grid-cols-2 place-items-center gap-4 rounded-3xl p-6 shadow-[0_8px_30px_rgba(139,92,246,0.18)] result-box-gradient">
            <Stat icon={MdOutlineMarkEmailRead} value={n(getTotalApplications(applications))} label={s.total}
                tone="bg-status-applied-bg text-status-applied" />
            <Stat icon={RiVideoOnAiFill} value={n(getTotalInterviews(applications))} label={s.interviewed}
                tone="bg-status-interview-bg text-status-interview" />
            <Stat icon={MdOutlineHandshake} value={n(getTotalOffers(applications))} label={s.offers}
                tone="bg-status-offer-bg text-status-offer" />
            <Stat icon={MdOutlineCancel} value={n(getTotalRejected(applications))} label={s.rejected}
                tone="bg-status-rejected-bg text-status-rejected" />
        </div>
    );
}
