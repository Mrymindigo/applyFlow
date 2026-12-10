"use client";
import Link from "next/link";
import { FiCalendar, FiChevronRight, FiClock, FiVideo } from "react-icons/fi";
import Title from "@/components/layout/Title";
import { useApplications } from "@/hooks/useApplications";
import { useI18n } from "@/context/LocaleContext";
import { useNow } from "@/hooks/useNow";
import { formatDateTime } from "@/utils/date";
import { getUpcomingInterviews } from "@/utils/upcomingInterviews";
import type { InterviewSituationProps } from "@/types/interviews";
export default function UpcomingInterview({href}:InterviewSituationProps) {
 const {applications,isLoaded}=useApplications(); const {dict,locale}=useI18n(); const now=useNow(); const t=dict.dashboard.upcoming;
 const items=now?getUpcomingInterviews(applications,now,3):[];
 return <section className="flex h-full min-h-[260px] w-full flex-col gap-3 rounded-3xl bg-background px-4 py-4 shadow-[0_8px_30px_rgba(139,92,246,0.12)]">
  <div className="flex items-center justify-between gap-2"><Title title={t.title}/><span className="rounded-full bg-primary-light px-2.5 py-1 text-xs font-semibold text-primary">{items.length}</span></div>
  <div className="flex min-h-0 flex-1 flex-col">
   {!isLoaded||!now?<div className="flex flex-1 flex-col gap-3 py-2" aria-label={dict.common.loading}>{[1,2].map(i=><div key={i} className="h-14 animate-pulse rounded-xl bg-black/5"/>)}</div>
   :items.length===0?<div className="flex flex-1 flex-col items-center justify-center py-6 text-center"><span className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary-light text-primary"><FiCalendar/></span><p className="text-sm font-medium text-text-primary">{t.emptyTitle}</p><p className="mt-1 max-w-xs text-xs leading-5 text-text-secondary">{t.emptyText}</p><Link href="/applications" className="mt-3 text-xs font-semibold text-primary hover:underline">{t.addInterview}</Link></div>
   :<ul className="flex-1 divide-y divide-black/5">{items.map(({application,interview})=><li key={`${application.id}-${interview.id}`} className="flex items-center gap-3 py-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary"><FiCalendar size={17}/></span><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-text-primary">{application.title||t.untitled}</p><p className="truncate text-xs text-text-secondary">{application.company}{interview.kind?` · ${interview.kind}`:""}</p><p className="mt-1 flex items-center gap-1 text-[11px] text-primary"><FiClock size={12}/>{formatDateTime(interview.at,locale)}</p></div>{interview.link&&<a href={interview.link} target="_blank" rel="noreferrer" aria-label={t.openMeeting} className="rounded-lg p-2 text-text-secondary hover:bg-primary-light hover:text-primary"><FiVideo size={16}/></a>}</li>)}</ul>}
   <Link href={href} className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">{t.viewCalendar}<FiChevronRight size={14} className="rtl:rotate-180"/></Link>
  </div>
 </section>;
}
