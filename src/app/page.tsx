
"use client"

import HeaderCalendar from '@/components/layout/dashboard/HeaderCalendar'
import ApplicationStatistics from '@/components/layout/dashboard/ApplicationStatics'
import JobAppliedChart from '@/components/layout/dashboard/JobAppliedChart'
// import NextSteps from '@/components/layout/dashboard/'
import RecentApplications from "@/components/layout/dashboard/RecentApplications";
import UpcomingInterview from "@/components/layout/dashboard/UpcomingInterview";
import { useI18n } from "@/context/LocaleContext";
import { format } from "@/dictionary/format";
import { useNow } from "@/hooks/useNow";
import { useProfile } from "@/hooks/useProfile";


export default function Home() {
  const { dict } = useI18n()
  const { profile } = useProfile()
  const now = useNow()

  // Greeting by time of day (the clock is only known in the browser, so the server renders the neutral one)
  const hour = now ? Number(now.slice(11, 13)) : null
  const d = dict.dashboard
  const greeting =
    hour === null ? d.greetingDefault
    : hour < 12 ? d.greetingMorning
    : hour < 18 ? d.greetingAfternoon
    : d.greetingEvening

  return (
    <div className="mt-8 flex flex-col gap-8">
      <div className="titleHeader flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex flex-col gap-2 items-center md:items-start">
          <h1 className="font-bold text-2xl text-text-primary">
            {format(greeting, { name: profile?.name ?? dict.common.guest })}
          </h1>
          <p className="text-xs text-text-secondary">
            {dict.dashboard.subtitle}
          </p>
        </div>
        <div className="calendar">
          <HeaderCalendar />
        </div>
      </div>

      {/* Dashboard overview: statistics, chart and upcoming interviews */}
      <div className="grid w-full gap-6 lg:min-h-[300px] lg:grid-cols-[35fr_25fr_40fr]">
        <div className="min-h-[260px] lg:min-h-0">
          <ApplicationStatistics />
        </div>

        <div className="min-h-[300px] lg:min-h-0">
          <JobAppliedChart />
        </div>

        <div className="min-h-[260px] lg:min-h-0">
          <UpcomingInterview href="/calendar" />
        </div>
      </div>

      {/* recent application history table */}
      <div>
        <RecentApplications />
      </div>
    </div>
  );
}
