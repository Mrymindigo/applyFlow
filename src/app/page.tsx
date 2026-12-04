
"use client"

import HeaderCalendar from '@/components/layout/dashboard/HeaderCalendar'
import ApplicationStatics from '@/components/layout/dashboard/ApplicationStatics'
import JobAppliedChart from '@/components/layout/dashboard/JobAppliedChart'
import UpcomingInterview from '@/components/layout/dashboard/UpcomingInterview'
import RecentApplications from "@/components/layout/dashboard/RecentApplications";


export default function Home() {

  return (
    <div className="mt-8 flex flex-col gap-8">
      <div className="titleHeader flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="font-bold text-2xl text-text-primary">
            Dashboard
          </h1>
          <p className="capitalize text-xs text-text-secondary">
            take's a look at your monthly job search application
          </p>
        </div>
        <div className="calendar">
          <HeaderCalendar />
        </div>
      </div>


      {/* User status charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.1fr_0.9fr_1.2fr] xl:h-75">
        <div className="min-w-0 min-h-70 xl:min-h-0">
          <ApplicationStatics />
        </div>

        <div className="min-w-0 min-h-70 xl:min-h-0">
          <JobAppliedChart />
        </div>

        <div className="min-w-0 min-h-70 xl:min-h-0">
          <UpcomingInterview href="/" />
        </div>
      </div>


      {/* recent application history table */}
      <div>
        <RecentApplications />
      </div>
    </div>
  );
}
