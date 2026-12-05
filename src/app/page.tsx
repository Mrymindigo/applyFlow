
"use client"

import HeaderCalendar from '@/components/layout/dashboard/HeaderCalendar'
import ApplicationStatics from '@/components/layout/dashboard/ApplicationStatics'
import JobAppliedChart from '@/components/layout/dashboard/JobAppliedChart'
import UpcomingInterview from '@/components/layout/dashboard/UpcomingInterview'
import RecentApplications from "@/components/layout/dashboard/RecentApplications";
import { useI18n } from "@/context/LocaleContext";


export default function Home() {
  const { dict } = useI18n()

  return (
    <div className="mt-8 flex flex-col gap-8">
      <div className="titleHeader flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="font-bold text-2xl text-text-primary">
            {dict.dashboard.title}
          </h1>
          <p className="text-xs text-text-secondary">
            {dict.dashboard.subtitle}
          </p>
        </div>

        <div className="calendar">
          <HeaderCalendar />
        </div>
      </div>

      {/* user status charts */}
      {/* one column on phones, three columns (35/25/40) from lg up */}
      <div className="grid w-full gap-6 lg:h-[300px] lg:grid-cols-[35fr_25fr_40fr]">
        <div className="min-h-[260px] lg:min-h-0">
          <ApplicationStatics />
        </div>

        <div className="min-h-[300px] lg:min-h-0">
          <JobAppliedChart />
        </div>

        <div className="min-h-[260px] lg:min-h-0">
          <UpcomingInterview href="/applications" />
        </div>
      </div>

      {/* recent application history table */}
      <div>
        <RecentApplications />
      </div>
    </div>
  );
}
